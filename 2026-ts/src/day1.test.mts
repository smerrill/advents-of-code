import { describe, it } from "node:test";
import assert from "node:assert";
import {
  multiplyThreeMostCommonIds,
  multiplyThreeLeastCommonIds,
} from "./day1.mts";
import { readFixture, contentToNumbers } from "./util.mts";

describe("Elf train help", async () => {
  it("Counts ids", async () => {
    const exampleIds = contentToNumbers(await readFixture("day1.example.txt"));
    const ids = contentToNumbers(await readFixture("day1.input.txt"));
    assert.equal(multiplyThreeMostCommonIds(exampleIds), 186276);
    assert.equal(multiplyThreeMostCommonIds(ids), 59343240);
    assert.equal(multiplyThreeLeastCommonIds(ids), 305154080);
  });
});
