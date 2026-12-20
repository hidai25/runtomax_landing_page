"use client";

import { GUIDE_STORE_URL, FR_GUIDE_STORE_URL, WEBSITE_STORE_URL, FR_WEBSITE_STORE_URL } from "@/app/_lib/site";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const KEY = "rtm-website-analytics-choice-v1";
const MEASUREMENT_ID = "G-NSJ1B47X6S";
type Choice = "accepted" | "rejected" | null;
type Language = "en" | "fr";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const copy = {
  en: { title: "Website analytics", body: "May we use Google Analytics to understand how people use this website?", accept: "Accept analytics", reject: "Reject analytics", settings: "Analytics settings", privacy: "Privacy policy", saved: "Your choice is saved on this device.", close: "Close", error: "Your browser could not save your choice. Please clear this site's data in your browser settings." },
  fr: { title: "Analyse du site", body: "Pouvons-nous utiliser Google Analytics pour comprendre l’utilisation de ce site ?", accept: "Accepter l’analyse", reject: "Refuser l’analyse", settings: "Paramètres d’analyse", privacy: "Politique de confidentialité", saved: "Votre choix est enregistré sur cet appareil.", close: "Fermer", error: "Votre navigateur n’a pas pu enregistrer votre choix. Veuillez effacer les données de ce site dans les réglages du navigateur." },
};

function readChoice(): Choice {
  try {
    const value = localStorage.getItem(KEY);
    return value === "accepted" || value === "rejected" ? value : null;
  } catch { return null; }
}

function cleanReferrer(): string {
  try {
    const ref = new URL(document.referrer);
    return ref.origin;
  } catch { return ""; }
}

export default function AnalyticsConsent({ lang }: { lang: Language }) {
  const t = copy[lang];
  const pathname = usePathname();
  const [choice, setChoice] = useState<Choice>(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => { setChoice(readChoice()); setReady(true); }, []);

  useEffect(() => {
    const showSettings = () => setOpen(true);
    window.addEventListener("rtm-open-analytics-settings", showSettings);
    return () => window.removeEventListener("rtm-open-analytics-settings", showSettings);
  }, []);

  useEffect(() => {
    if (!ready || choice !== "accepted") return;
    (window as unknown as Record<string, unknown>)[`ga-disable-${MEASUREMENT_ID}`] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer!.push(arguments); };
    const gtag = window.gtag;
    if (!document.getElementById("rtm-ga-script")) {
      gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      gtag("js", new Date());
      gtag("config", MEASUREMENT_ID, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
      const script = document.createElement("script");
      script.id = "rtm-ga-script";
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
      document.head.appendChild(script);
    }
    gtag("event", "page_view", { page_location: window.location.origin + (pathname || "/"), page_referrer: cleanReferrer(), page_title: document.title });
  }, [choice, pathname, ready]);

  useEffect(() => {
    if (choice !== "accepted") return;
    function recordDownloadTap(event: MouseEvent) {
      if (event.button !== 0 && !(event.type === "auxclick" && event.button === 1)) return;
      if (!(event.target instanceof Element)) return;
      const guide = /^\/(?:fr\/)?guides\/[^/]+\/?$/.test(location.pathname);
      const french = location.pathname.startsWith("/fr/");
      const storeUrl = guide
        ? (french ? FR_GUIDE_STORE_URL : GUIDE_STORE_URL)
        : (french ? FR_WEBSITE_STORE_URL : WEBSITE_STORE_URL);
      const link = event.target.closest<HTMLAnchorElement>('a[id^="app-store-"]');
      if (!link || link.href !== storeUrl || readChoice() !== "accepted") return;
      window.gtag?.("event", guide ? "guide_app_store_click" : "website_app_store_click", {
        link_id: link.id,
        link_url: storeUrl,
        page_location: location.origin + location.pathname,
      });
    }
    document.addEventListener("click", recordDownloadTap, true);
    document.addEventListener("auxclick", recordDownloadTap, true);
    return () => {
      document.removeEventListener("click", recordDownloadTap, true);
      document.removeEventListener("auxclick", recordDownloadTap, true);
    };
  }, [choice]);

  function choose(value: Exclude<Choice, null>) {
    if (value === "rejected") {
      (window as unknown as Record<string, unknown>)[`ga-disable-${MEASUREMENT_ID}`] = true;
      document.cookie.split(";").forEach((item) => {
        const name = item.trim().split("=")[0];
        if (!/^_ga(?:_|$)/.test(name)) return;
        const expired = `${name}=; Max-Age=0; path=/; SameSite=Lax`;
        document.cookie = expired;
        document.cookie = `${expired}; domain=.runtomax.com`;
      });
    }
    try {
      localStorage.setItem(KEY, value);
      if (localStorage.getItem(KEY) !== value) throw new Error("Preference not saved");
    } catch {
      // Fail closed for the current page. Tell the visitor if the browser
      // cannot persist the new choice.
      if (value === "rejected") {
        (window as unknown as Record<string, unknown>)[`ga-disable-${MEASUREMENT_ID}`] = true;
        try {
          localStorage.removeItem(KEY);
          if (localStorage.getItem(KEY) === null) {
            window.location.reload();
            return;
          }
        } catch { /* Show the browser-data clearing instructions below. */ }
        setChoice("rejected");
      }
      setError(true);
      return;
    }
    if (value === "rejected" && choice === "accepted") {
      window.location.reload();
      return;
    }
    setChoice(value);
    setError(false);
    setOpen(false);
  }

  if (!ready) return null;
  return <>
    {(choice === null || open) && <section role="region" aria-label={t.title} className="fixed bottom-3 left-3 right-3 z-[101] mx-auto max-w-xl rounded-2xl border border-zinc-600 bg-zinc-900 p-5 text-white shadow-xl">
      <h2 className="font-semibold text-lg">{t.title}</h2>
      <p className="mt-2 text-sm text-zinc-200">{t.body} <a href="/privacy/" className="underline">{t.privacy}</a></p>
      {!error && <p className="mt-2 text-xs text-zinc-400">{t.saved}</p>}
      {error && <p role="alert" className="mt-2 text-sm text-amber-300">{t.error}</p>}
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => choose("accepted")} className="rounded-full border border-white px-4 py-2 text-sm font-semibold">{t.accept}</button>
        {choice !== null && <button type="button" onClick={() => { setOpen(false); setError(false); }} className="rounded-full px-4 py-2 text-sm underline">{t.close}</button>}
        <button type="button" onClick={() => choose("rejected")} className="rounded-full border border-white px-4 py-2 text-sm font-semibold">{t.reject}</button>
      </div>
    </section>}
  </>;
}
