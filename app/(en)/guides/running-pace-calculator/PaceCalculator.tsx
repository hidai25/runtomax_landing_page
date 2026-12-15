"use client";

import { useState } from "react";
import { ArrowDown, ChevronDown, Flag, Gauge, Timer } from "lucide-react";
import { inputs, parseInput, races, readings, splits, type Marker, type Mode } from "./pace";

const active = "bg-[#1FE26C] text-black";
const inactive = "text-zinc-300 hover:bg-white/10 hover:text-white";
const label = "text-xs font-medium text-zinc-300";
const input = "w-full min-w-0 rounded-xl border border-white/20 bg-black/50 px-1 py-2 text-center text-3xl font-semibold tabular-nums focus:border-[#1FE26C] focus:outline-none focus:ring-1 focus:ring-[#1FE26C]";

type Race = typeof races[number];

function SplitTable({ race, pace }: { race: Race; pace: number | undefined }) {
  const [unit, setUnit] = useState<Marker>("km");
  const [expanded, setExpanded] = useState(false);
  if (pace === undefined) return null;
  const rows = splits(race.km, pace, unit);
  const compact = !expanded && rows.length > 8;
  const suffix = unit === "km" ? "km" : "mi";

  return <section aria-labelledby="splits-title" className="mt-4">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 id="splits-title" className="font-bebas text-3xl sm:text-4xl">Even splits</h2>
      <div className="flex rounded-full border border-white/15 bg-zinc-950 p-1" role="group" aria-label="Split distance">
        {(["km", "mile"] as const).map(u =>
          <button key={u} aria-pressed={u === unit} onClick={() => setUnit(u)}
            className={`min-h-10 rounded-full px-5 text-sm font-semibold ${unit === u ? active : inactive}`}>
            {u === "km" ? "km" : "Miles"}
          </button>)}
      </div>
    </div>
    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
      Compare the time on your watch with the elapsed time at each marker.
      {!Number.isInteger(rows[rows.length - 1].distance) && " The final split covers the distance from the last marker to the finish."}
    </p>
    <table className="mt-4 w-full text-right text-sm tabular-nums sm:text-base">
      <caption className="sr-only">Even {unit} splits for {race.km} km</caption>
      <thead className="text-xs text-zinc-400"><tr>
        <th scope="col" className="py-3 text-left font-medium">Marker</th>
        <th scope="col" className="font-medium">Split time</th>
        <th scope="col" className="font-medium">Elapsed time</th>
      </tr></thead>
      <tbody id="split-rows">
        {rows.map((row, i) => {
          if (compact && i === 5) return <tr key="more" className="border-t border-white/10">
            <td colSpan={3} className="text-center">
              <button aria-expanded={false} aria-controls="split-rows" onClick={() => setExpanded(true)} className="min-h-12 w-full text-sm font-medium text-[#1FE26C] hover:underline">
                Show all {rows.length} splits <ChevronDown size={16} className="inline" aria-hidden="true" />
              </button>
            </td>
          </tr>;
          if (compact && i > 5 && !row.finish) return null;
          return <tr key={i} className={`border-t border-white/10 ${row.finish ? "font-semibold text-[#1FE26C]" : ""}`}>
            <th scope="row" className="py-3 text-left font-medium">
              {row.finish && <Flag aria-hidden="true" size={14} className="mr-2 inline" />}
              {row.finish ? <><span className="sr-only sm:not-sr-only">Finish · </span>{Number(row.distance.toFixed(4))}</> : i + 1} {suffix}
            </th>
            <td>{row.segment}</td><td>{row.elapsed}</td>
          </tr>;
        })}
      </tbody>
    </table>
    {expanded && rows.length > 8 && <button aria-expanded={true} aria-controls="split-rows" onClick={() => setExpanded(false)}
      className="min-h-12 w-full text-sm text-[#1FE26C] hover:underline">Show fewer splits</button>}
  </section>;
}

export default function PaceCalculator() {
  const [race, setRace] = useState<Race>(races[0]);
  const [mode, setMode] = useState<Mode>("finish");
  const [fields, setFields] = useState(["0", "30", "00"]);
  // Changing the input unit alone must never compound rounding errors.
  const [exactPace, setExactPace] = useState<number | null>(null);
  const parsed = parseInput(race.km, mode, fields);
  const pace = exactPace ?? parsed.pace;
  const result = pace ? readings(race.km, pace) : null;
  const speed = mode === "kph" || mode === "mph";
  const units = speed ? [mode === "kph" ? "km/h" : "mph"] : mode === "finish" ? ["Hours", "Minutes", "Seconds"] : ["Minutes", "Seconds"];

  function switchMode(next: Mode) {
    const value = pace ?? race.minutes * 60 / race.km;
    setFields(readings(race.km, value)[next].split(":"));
    setMode(next);
    setExactPace(value);
  }

  function selectRace(next: Race) {
    if (next === race) return;
    setRace(next);
    if (mode === "finish") {
      setExactPace(null);
      setFields(readings(next.km, next.minutes * 60 / next.km).finish.split(":"));
    }
  }

  return <div>
    <section aria-label="Pace calculator" className="grid overflow-hidden rounded-3xl border border-white/15 bg-[#111213] md:grid-cols-2">
      <div className="p-5 sm:p-7">
        <fieldset>
          <legend className="mb-2 w-full text-sm font-semibold">Race distance <span className="float-right font-normal text-zinc-400">{race.km} km</span></legend>
          <div className="grid grid-cols-[1fr_1fr_1fr_1.6fr] gap-1 rounded-xl bg-black p-1">
            {races.map(r => <button key={r.name} aria-pressed={r === race} aria-label={r.name === "Half" ? "Half marathon" : r.name}
              onClick={() => selectRace(r)} className={`min-h-11 rounded-lg text-xs font-semibold sm:text-sm ${r === race ? active : inactive}`}>{r.name}</button>)}
          </div>
        </fieldset>
        <div className="mb-3 mt-5 flex flex-wrap items-center justify-between gap-1">
          <label className="text-sm font-semibold" htmlFor="pace-mode">Calculate from</label>
          <div className="relative">
            <select id="pace-mode" value={mode} onChange={e => switchMode(e.target.value as Mode)}
              className="min-h-11 appearance-none rounded-lg border border-white/15 bg-zinc-950 py-2 pl-3 pr-8 text-base text-white">
              {Object.entries(inputs).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-3.5" size={16} aria-hidden="true" />
          </div>
        </div>
        <div role="group" aria-label={inputs[mode]} className="flex gap-2">
          {units.map((name, i) => <label key={name} className="min-w-0 flex-1 text-center">
            <input type="text" inputMode={speed ? "decimal" : "numeric"} autoComplete="off" className={input}
              aria-invalid={!result} aria-describedby={result ? undefined : "pace-error"}
              onFocus={e => e.target.select()} value={fields[i]} onChange={e => {
                setExactPace(null);
                setFields(fields.map((f, index) => index === i ? e.target.value : f));
              }} />
            <span className={label}>{name}</span>
          </label>)}
        </div>
        {!result && <p className="mt-2 text-sm text-amber-300" role="alert" id="pace-error">{parsed.error}</p>}
      </div>
      <div className="relative isolate flex flex-col justify-between gap-5 overflow-hidden border-t border-white/10 bg-gradient-to-br from-[#11281c] to-[#07110d] p-5 sm:p-7 md:border-l md:border-t-0" role="status" aria-atomic="true">
        <svg aria-hidden="true" className="pointer-events-none absolute -right-20 -top-14 -z-10 text-[#1FE26C]/15" width="260" height="200" viewBox="0 0 260 200" fill="none">
          {[0, 1, 2, 3, 4, 5, 6].map(i => <path key={i} d={`M${5 + i * 9} -5v17a${152 - i * 9} ${152 - i * 9} 0 0 0 ${152 - i * 9} ${152 - i * 9}h108`} stroke="currentColor" />)}
        </svg>
        <div className="flex items-center gap-2 text-sm font-medium text-zinc-200"><Timer size={17} aria-hidden="true" /> Finish time
          <span className="ml-auto text-xl font-semibold tabular-nums text-white">{result?.finish ?? "—"}</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {(["km", "mile"] as const).map(u => <div key={u}>
            <span className="block font-bebas text-[clamp(2.8rem,13vw,4.75rem)] leading-none text-[#1FE26C]">{result?.[u] ?? "—"}</span>
            <span className="text-sm text-zinc-300">min / {u}</span>
          </div>)}
        </div>
        <div className="border-t border-white/15 pt-3">
          <p className="flex items-center gap-2 text-sm text-zinc-300"><Gauge size={17} aria-hidden="true" /> Treadmill speed</p>
          <div className="mt-1 grid grid-cols-2 gap-2 text-sm text-zinc-300">
            <span><strong className="text-xl tabular-nums text-white">{result?.kph ?? "—"}</strong> km/h</span>
            <span><strong className="text-xl tabular-nums text-white">{result?.mph ?? "—"}</strong> mph</span>
          </div>
        </div>
      </div>
    </section>
    <a href="#watch" className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-[#1FE26C] hover:underline">
      Follow this pace on Apple Watch <ArrowDown size={15} aria-hidden="true" />
    </a>
    <SplitTable race={race} pace={pace} />
  </div>;
}
