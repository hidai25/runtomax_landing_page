"use client";

import { useState } from "react";
import { clock, readings } from "../running-pace-calculator/pace";

const goal = 135 * 60;
const halfway = goal / 2;
const choices = [
  { label: "25s ahead", gap: -25 },
  { label: "On time", gap: 0 },
  { label: "25s behind", gap: 25 },
];

export default function HalfwayExample() {
  const [gap, setGap] = useState(-25);
  const elapsed = halfway + gap;
  const kmLeft = 21.0975 / 2;
  const needed = readings(kmLeft, (goal - elapsed) / kmLeft);

  return (
    <section className="rounded-2xl border border-white/15 bg-zinc-950 p-4 sm:p-6" aria-labelledby="example-heading">
      <h2 id="example-heading" className="text-xl font-semibold">Halfway through a 2:15 half marathon</h2>
      <fieldset className="mt-4">
        <legend className="text-sm text-zinc-300">Try a different gap at halfway</legend>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {choices.map(({ label, gap: value }) => (
            <label key={value} className="cursor-pointer">
              <input type="radio" name="halfway-gap" checked={gap === value} value={value}
                onChange={() => setGap(value)} className="peer sr-only" />
              <span className="flex h-full min-h-11 items-center justify-center rounded-lg bg-zinc-800 px-1 py-2 text-center text-sm font-medium peer-checked:bg-[#1FE26C] peer-checked:text-black peer-focus-visible:outline peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white">{label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <dl aria-live="polite" aria-atomic="true" className="mt-4 divide-y divide-white/10 text-sm tabular-nums sm:text-base">
        {[
          ["Time at halfway", clock(elapsed)],
          ["Finish at goal pace from here", clock(elapsed + halfway)],
          ["Finish if you repeat your first half", clock(elapsed * 2)],
          ["Pace needed for 2:15", `${needed.km}/km · ${needed.mile}/mi`],
        ].map(([label, value]) => (
          <div key={label} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3 py-3 last:pb-0">
            <dt className="text-zinc-300">{label}</dt>
            <dd className="font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
