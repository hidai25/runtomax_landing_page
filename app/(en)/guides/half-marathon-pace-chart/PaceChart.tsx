"use client";

import { useState } from "react";

const courseKm = 21.0975;
const kmPerMile = 1.609344;
const goals = [90, 100, 105, 110, 115, 119.5, 120, 125, 130, 135, 150, 165, 180];

function clock(seconds: number) {
  const total = Math.round(seconds);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor(total / 60) % 60;
  const remainder = String(total % 60).padStart(2, "0");
  return hours ? `${hours}:${String(minutes).padStart(2, "0")}:${remainder}` : `${minutes}:${remainder}`;
}

export default function PaceChart() {
  const [goal, setGoal] = useState(119.5);
  const [unit, setUnit] = useState("km");
  const secondsPerKm = goal * 60 / courseKm;
  const stepKm = unit === "km" ? 1 : kmPerMile;
  const markers = Array.from({ length: Math.floor(courseKm / stepKm) }, (_, i) => i + 1);
  const control = "mt-1 block min-h-11 w-full rounded-lg border border-white/25 bg-zinc-900 px-3 text-white";
  return (
    <section aria-labelledby="splits-title" className="mt-8 rounded-2xl border border-white/15 bg-zinc-950 p-4 sm:p-6">
      <h2 id="splits-title" className="text-2xl font-bold">Race-day split chart</h2>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <label>Finish goal<select className={control} value={goal} onChange={e => setGoal(Number(e.target.value))}>
          {goals.map(minutes => <option key={minutes} value={minutes}>{clock(minutes * 60)}</option>)}
        </select></label>
        <label>Markers<select className={control} value={unit} onChange={e => setUnit(e.target.value)}>
          <option value="km">Kilometres</option><option value="mi">Miles</option>
        </select></label>
      </div>
      <p aria-live="polite" className="my-5 text-lg font-semibold tabular-nums text-[#1FE26C]">{clock(secondsPerKm)} /km · {clock(secondsPerKm * kmPerMile)} /mile</p>
      <table className="w-full text-left tabular-nums">
        <caption className="sr-only">Elapsed time at each {unit === "km" ? "kilometre" : "mile"} for a {clock(goal * 60)} half marathon</caption>
        <thead className="text-zinc-400"><tr><th scope="col" className="pb-2">Course marker</th><th scope="col" className="pb-2 text-right">Elapsed time</th></tr></thead>
        <tbody>{markers.map(marker => <tr key={marker} className="border-t border-white/10">
          <th scope="row" className="py-1.5 font-normal">{marker} {unit}</th><td className="text-right">{clock(marker * stepKm * secondsPerKm)}</td>
        </tr>)}</tbody>
        <tfoot><tr className="border-t border-white/30 font-bold"><th scope="row" className="pt-3">Finish</th><td className="pt-3 text-right">{clock(goal * 60)}</td></tr></tfoot>
      </table>
    </section>
  );
}
