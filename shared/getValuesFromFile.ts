import { readFile } from "node:fs/promises";

export async function getValuesFromFile(filePath: string) {
  const data = await readFile(filePath, "utf-8");
  const array = data.split(/\n/).filter(Boolean);
  return array;
}
