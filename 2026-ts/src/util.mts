import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

export const readFixture = async (fileName: string): Promise<string> => {
  const path = resolve("fixtures/", fileName);
  return await readFile(path, { encoding: "utf8" });
};

export const contentToNumbers = (input: string): number[] =>
  input.split("\n").map((i) => parseInt(i));
