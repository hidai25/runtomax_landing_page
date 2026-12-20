const halfMarathonKm = 21.0975;

export const races = [
  { name: "5K", km: 5, minutes: 30 },
  { name: "10K", km: 10, minutes: 55 },
  { name: "Half", km: halfMarathonKm, minutes: 120 },
  { name: "Marathon", km: 42.195, minutes: 240 },
] as const;

export const kmPerMile = 1.609344;
export const inputs = {
  finish: "Finish time",
  km: "Pace per km",
  mile: "Pace per mile",
  kph: "Speed in km/h",
  mph: "Speed in mph",
};
export type Mode = keyof typeof inputs;
export type Marker = "km" | "mile";

export function clock(seconds: number, format: "finish" | "pace" | "split" = "split") {
  const total = Math.round(seconds);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor(total / 60);
  const pad = (n: number) => String(n).padStart(2, "0");
  const prefix = format === "finish" || (hours && format === "split") ? `${hours}:${pad(minutes % 60)}` : String(minutes);
  return `${prefix}:${pad(total % 60)}`;
}

// Keep all calculations in unrounded seconds per kilometre. Only round for display.
export function readings(km: number, secondsPerKm: number) {
  return {
    finish: clock(km * secondsPerKm, "finish"),
    km: clock(secondsPerKm, "pace"),
    mile: clock(secondsPerKm * kmPerMile, "pace"),
    kph: (3600 / secondsPerKm).toFixed(2),
    mph: (3600 / (secondsPerKm * kmPerMile)).toFixed(2),
  };
}

// Riegel projection. Compare two published assumptions about how pace
// changes with distance. These are scenarios, not an uncertainty interval.
export function predictHalfMarathon(km: 5 | 10, seconds: number) {
  const ratio = halfMarathonKm / km;
  const finishSeconds = seconds * ratio ** 1.07;
  return {
    ...readings(halfMarathonKm, finishSeconds / halfMarathonKm),
    alternative: clock(seconds * ratio ** 1.06, "finish"),
  };
}

export function parseInput(km: number, mode: Mode, fields: string[]) {
  let pace: number;
  if (mode === "kph" || mode === "mph") {
    const speed = fields[0].replace(",", ".");
    if (!/^\d+(\.\d{1,2})?$/.test(speed) || Number(speed) === 0) {
      return { error: "Enter a positive speed with up to two decimal places." };
    }
    pace = 3600 / (Number(speed) * (mode === "mph" ? kmPerMile : 1));
  } else {
    if (fields.some(f => !/^\d{1,2}$/.test(f))) return { error: "Fill in each box with one or two digits." };
    if (fields.slice(1).some(f => Number(f) > 59)) {
      return { error: mode === "finish" ? "Minutes and seconds must be below 60." : "Seconds must be below 60." };
    }
    const seconds = fields.reduce((total, field) => total * 60 + Number(field), 0);
    if (seconds === 0) return { error: "Enter a time longer than zero." };
    pace = seconds / (mode === "finish" ? km : mode === "mile" ? kmPerMile : 1);
  }
  // Keep both pace inputs in mm:ss, including when the runner switches units.
  if (pace < 60 || pace > 3600) return { error: "Choose a pace between 1:00 and 60:00 per km." };
  return { pace };
}

export function splits(km: number, pace: number, unit: Marker) {
  const step = unit === "km" ? 1 : kmPerMile;
  return Array.from({ length: Math.ceil(km / step) }, (_, i) => {
    const distance = Math.min(km, (i + 1) * step);
    return {
      finish: distance === km,
      distance: distance / step,
      elapsed: clock(pace * distance),
      segment: clock(pace * (distance - i * step)),
    };
  });
}
