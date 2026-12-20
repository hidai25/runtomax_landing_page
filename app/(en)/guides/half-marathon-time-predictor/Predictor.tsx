"use client";

import { useState } from "react";
import { Flag, RotateCcw } from "lucide-react";
import { parseInput, predictHalfMarathon } from "../running-pace-calculator/pace";

const examples = { 5: ["0", "25", "00"], 10: ["0", "54", "00"] };

export default function Predictor() {
  const [distance, setDistance] = useState<5 | 10>(10);
  const [times, setTimes] = useState(examples);
  const fields = times[distance];
  const input = parseInput(distance, "finish", fields);
  const result = input.pace === undefined ? null : predictHalfMarathon(distance, input.pace * distance);

  function update(index: number, value: string) {
    const time = fields.map((field, i) => index === i ? value : field);
    setTimes({ ...times, [distance]: time });
  }

  return (
    <section aria-label="Half marathon calculator" className="overflow-hidden rounded-3xl border border-white/15 bg-zinc-950 md:grid md:grid-cols-2">
      <div className="p-5 sm:p-7">
        <fieldset>
          <legend className="mb-3 text-sm font-semibold">Your recent race</legend>
          <div className="grid grid-cols-2 gap-1 rounded-xl bg-zinc-900 p-1">
            {([5, 10] as const).map(km => (
              <label key={km} className="cursor-pointer">
                <input type="radio" className="peer sr-only" name="race-distance" value={km}
                  checked={distance === km} onChange={() => setDistance(km)} />
                <span className="flex min-h-11 items-center justify-center rounded-lg font-semibold text-zinc-300 peer-checked:bg-[#1FE26C] peer-checked:text-black peer-focus-visible:outline peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white">
                  {km}K
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="mt-4 sm:mt-6" aria-describedby="time-help">
          <legend className="text-sm font-semibold">{distance}K finish time</legend>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {["Hours", "Minutes", "Seconds"].map((unit, i) => (
              <label key={unit} className="min-w-0 text-center text-xs text-zinc-300">
                <input type="text" inputMode="numeric" autoComplete="off" maxLength={2} value={fields[i]}
                  onFocus={event => event.target.select()}
                  onChange={event => update(i, event.target.value)}
                  onBlur={() => { if (i && /^\d$/.test(fields[i])) update(i, fields[i].padStart(2, "0")); }}
                  aria-invalid={!result} aria-describedby={result ? undefined : "prediction-error"}
                  className="mb-2 block w-full rounded-xl border border-white/20 bg-black px-1 py-2 text-center text-3xl font-semibold tabular-nums text-white focus:border-[#1FE26C] focus:outline-none focus:ring-1 focus:ring-[#1FE26C]" />
                {unit}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 text-xs sm:mt-4">
          <p id="time-help" className="text-zinc-400">Updates as you type.</p>
          <button type="button" onClick={() => setTimes({ ...times, [distance]: examples[distance] })}
            className="inline-flex min-h-11 items-center gap-1.5 font-medium text-zinc-200 hover:text-white">
            <RotateCcw size={14} aria-hidden="true" /> Reset example
          </button>
        </div>
      </div>
      <div role="status" aria-atomic="true" className="flex flex-col justify-center border-t border-[#1FE26C]/20 bg-[#1FE26C]/[0.065] p-5 sm:p-7 md:border-l md:border-t-0">
        <h2 className="flex items-center gap-2 text-sm font-medium text-zinc-100">
          <Flag size={17} className="text-[#1FE26C]" aria-hidden="true" /> Estimated half marathon
        </h2>
        {result ? <>
          <p className="mt-3 font-bebas text-[clamp(4.5rem,16vw,6rem)] leading-none tabular-nums text-[#1FE26C]">{result.finish}</p>
          <dl className="mt-3 grid grid-cols-2 gap-3 border-t border-white/15 pt-4">
            {[["Per kilometre", result.km], ["Per mile", result.mile]].map(([label, pace]) => (
              <div key={label}>
                <dt className="text-sm text-zinc-300">{label}</dt>
                <dd className="mt-1 text-2xl font-semibold tabular-nums">{pace}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm leading-relaxed text-zinc-300">
            With a smaller slowdown, the estimate is <strong className="text-white">{result.alternative}</strong>.{" "}
            <a href="#formula" className="whitespace-nowrap underline underline-offset-4 hover:text-white">Why two times?</a>
          </p>
        </> : (
          <p id="prediction-error" className="mt-4 text-base text-amber-200">{input.error}</p>
        )}
      </div>
    </section>
  );
}
