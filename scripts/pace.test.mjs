// Run with node --test scripts/pace.test.mjs on Node 24+.
import assert from "node:assert/strict";
import test from "node:test";
import { parseInput, predictHalfMarathon, races, readings, splits } from "../app/(en)/guides/running-pace-calculator/pace.ts";

test("a 30 minute 5K converts to both paces and belt speeds", () => {
  const { pace } = parseInput(5, "finish", ["0", "30", "00"]);
  assert.deepEqual(readings(5, pace), {
    finish: "0:30:00", km: "6:00", mile: "9:39", kph: "10.00", mph: "6.21",
  });
  const miles = splits(5, pace, "mile");
  assert.deepEqual(miles.map(row => row.elapsed), ["9:39", "19:19", "28:58", "30:00"]);
  assert.equal(miles.at(-1).segment, "1:02");
});

test("treadmill speeds and pace inputs work in either unit", () => {
  assert.equal(parseInput(10, "kph", ["8"]).pace, 450);
  assert.equal(parseInput(10, "km", ["7", "30"]).pace, 450);
  assert.equal(parseInput(10, "mph", ["6"]).pace, parseInput(10, "mile", ["10", "0"]).pace);
  assert.equal(readings(5, parseInput(5, "mph", ["6,2"]).pace).finish, "0:30:04");
  assert.equal(readings(10, parseInput(10, "km", ["5", "00"]).pace).finish, "0:50:00");
});

test("every race ends exactly once and partial splits retain the full course distance", () => {
  for (const [i, race] of races.entries()) {
    const pace = race.minutes * 60 / race.km;
    for (const unit of ["km", "mile"]) {
      const rows = splits(race.km, pace, unit);
      assert.equal(rows.length, (unit === "km" ? [5, 10, 22, 43] : [4, 7, 14, 27])[i]);
      assert.equal(rows.filter(row => row.finish).length, 1);
      assert.equal(rows.at(-1).elapsed, ["30:00", "55:00", "2:00:00", "4:00:00"][i]);
    }
  }
  const half = splits(21.0975, 7170 / 21.0975, "km");
  assert.equal(half[9].elapsed, "56:39");
  assert.equal(half.at(-1).segment, "0:33");
  assert.equal(splits(42.195, 14400 / 42.195, "km").at(-1).segment, "1:07");
});

test("clock carries across minute and hour boundaries without rounding each lap first", () => {
  assert.equal(readings(10, 359.96).finish, "1:00:00");
  assert.equal(readings(10, 359.96).km, "6:00");
  assert.equal(readings(5, 3600).mile, "96:34");
});

test("bad inputs return a helpful error instead of stale results", () => {
  for (const [mode, value] of [
    ["finish", "0:00:00"], ["finish", "1:60:00"], ["km", "5:60"], ["mile", "5:"],
    ["km", "-5:10"], ["mph", ""], ["kph", "0"], ["mph", "1e3"], ["kph", "3.4.5"],
  ]) assert.ok(parseInput(5, mode, value.split(":")).error);
});

test("half marathon projections keep both slowdown assumptions and round paces separately", () => {
  for (const [distance, minutes, main, other, perKm, perMile] of [
    [10, 54, "2:00:02", "1:59:09", "5:41", "9:09"],
    [5, 25, "1:56:40", "1:55:00", "5:32", "8:54"],
    [10, 60, "2:13:23", "2:12:23", "6:19", "10:10"],
    [5, 30, "2:20:00", "2:18:00", "6:38", "10:41"],
  ]) {
    const { finish, alternative, km, mile } = predictHalfMarathon(distance, minutes * 60);
    assert.deepEqual([finish, alternative, km, mile], [main, other, perKm, perMile]);
  }
});
