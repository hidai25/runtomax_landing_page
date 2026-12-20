import { applicationJsonLd } from "@/app/_lib/site";

export default function AppFacts({ lang, page }: { lang: "en" | "fr"; page: "home" | "faq" }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(applicationJsonLd(lang, page)) }} />;
}
