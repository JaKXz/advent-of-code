import { test } from "uvu";
import * as assert from "uvu/assert";

import { input } from "../shared/download-input.js";
import { time } from "../shared/timer.js";

const data: string[] = (await input(import.meta.url)).split("\n");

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
  assert.equal(
    soln(ex, (a, b) => a.length - b.length),
    193050,
  );
  console.log(await time(soln.bind(null, ex, (a, b) => a.length - b.length)));
});

test("p2", async () => {
  assert.equal(
    soln(data, (a, b) => a.length - b.length),
    85599756,
  );
  console.log(await time(soln.bind(null, data, (a, b) => a.length - b.length)));
});

test.run();
