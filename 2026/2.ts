import { test } from "uvu";
import * as assert from "uvu/assert";

import { input } from "../shared/download-input.js";
import { time } from "../shared/timer.js";

const data: string = (await input(import.meta.url)).trim();

const colours = ["r", "o", "y", "g", "b", "v"];

function distance(start = "r", program = data) {
  const distances = colours.reduce(
    (acc, colour, i) => ({
      ...acc,
      [colour]: {
        [colour]: colours.length,
        ...Object.fromEntries(
          Array.from({ length: colours.length - 1 }).map((_, j) => [
            colours[(i + j + 1) % colours.length],
            j + 1,
          ]),
        ),
      },
    }),
    {},
  );

  let sum = 0;
  for (const char of program) {
    sum += distances[start][char];
    start = char;
  }
  return sum;
}

(
  [
    ["vvvvvv", 35],
    ["roygbv", 11],
    ["vbgyor", 30],
    ["obbvb", 16],
  ] as const
).forEach(([program, result]) => {
  test(program, () => {
    // const program = "obbvb";
    // console.log(maps);
    assert.equal(distance("r", program), result);
  });
});

test("p1", async () => {
  assert.equal(distance(), 3840);
  console.log(await time(distance));
});

test.run();
