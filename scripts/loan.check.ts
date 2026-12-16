import assert from "node:assert/strict";
import { calcLimit, calcMonthly } from "../src/lib/loan.ts";

// Values shown in the design mockups for the default inputs.
const m = calcMonthly(3_500_000, 5.3, 30);
assert.equal(m.monthly, 19_436);
assert.equal(m.minIncome, 48_590); // mockup shows 48,589 (static copy); formula rounds 48,590
assert.equal(calcMonthly(0, 5.3, 30).monthly, 0);
assert.equal(calcLimit(20_000, 0, 30).capacity, 8_000);
assert.equal(calcLimit(1_000, 5_000, 30).maxLoan, 0);
console.log("loan ok");
