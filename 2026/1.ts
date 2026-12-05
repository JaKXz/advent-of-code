import { test } from "uvu";
import * as assert from "uvu/assert";

import { input } from "../shared/download-input.js";
import { time } from "../shared/timer.js";

const data: string[] = (await input(import.meta.url)).split("\n");
// sort the list first
// group the list by the same values
// pick the 3 biggest sub lists

function soln(
  input = data,
  sort = (a: unknown[], b: unknown[]) => b.length - a.length,
) {
  const [[a], [b], [c]] = Object.values(
    Object.groupBy(input, (val) => val),
  ).toSorted(sort);
  return Number(a) * Number(b) * Number(c);
}

const ex = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`
  .split("\n")
  .map((val) => val.trim());
test("p1 ex", async () => {
  const result = soln(ex);

  assert.equal(result, 186276);
  console.log(await time(soln.bind(null, ex)));
});

test("p1", async () => {
  console.log(await time(soln));
  assert.equal(soln(), 558775350);
});

test("p2 ex", async () => {
  console.log(soln(ex, (a, b) => a.length - b.length));
});

test.run();
