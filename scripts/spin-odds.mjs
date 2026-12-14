// Simulates the Spin & Win draw and checks that the wheel lands on what was
// drawn. Run: node --experimental-strip-types scripts/spin-odds.mjs [spins]
//
// Plain .mjs rather than .ts so `npm run lint` (tsc) does not reject the
// .ts import extension that Node's type stripping needs.
import {
  SEGMENTS,
  landingRotation,
  makeCode,
  pickSegment,
  segmentAt,
} from "../lib/spin.ts";

const spins = Number(process.argv[2]) || 100_000;
const counts = new Array(SEGMENTS.length).fill(0);
let misses = 0;

for (let i = 0; i < spins; i++) {
  const index = pickSegment(SEGMENTS, Math.random);
  counts[index]++;
  // A spin from wherever an earlier one left off, as the wheel would.
  const from = Math.random() * 3600;
  const end = landingRotation(index, SEGMENTS.length, Math.random, from);
  if (segmentAt(end, SEGMENTS.length) !== index || end - from < 5 * 360) misses++;
}

const total = SEGMENTS.reduce((s, x) => s + x.weight, 0);
const pct = (n) => ((n / spins) * 100).toFixed(3).padStart(7) + "%";
console.log(`${spins.toLocaleString()} simulated spins\n`);
console.log("segment   expected   simulated");
SEGMENTS.forEach((s, i) => {
  const expected = ((s.weight / total) * 100).toFixed(3).padStart(7) + "%";
  console.log(`${s.id.padEnd(8)}  ${expected}   ${pct(counts[i])}`);
});
const wins = SEGMENTS.reduce((n, s, i) => n + (s.codePrefix ? counts[i] : 0), 0);
console.log(`\nany prize: ${pct(wins)}   no prize: ${pct(spins - wins)}`);
console.log(`landing mismatches: ${misses}`);
console.log(`sample codes: ${makeCode("FIN5", Math.random)}, ${makeCode("FIN10", Math.random)}`);
if (misses) process.exit(1);
