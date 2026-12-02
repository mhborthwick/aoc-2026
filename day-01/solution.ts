import path from "node:path";
import { getValuesFromFile } from "../shared/getValuesFromFile.ts";

export async function solution() {
  const __dirname = import.meta.dirname;
  const filePath = path.resolve(__dirname, "input.txt");
  const values = await getValuesFromFile(filePath);
  const map = new Map();
  for (const v of values) {
    const vInt = parseInt(v);
    if (map.has(vInt)) {
      map.set(vInt, map.get(vInt) + 1);
    } else {
      map.set(vInt, 1);
    }
  }
  // part 1
  const arr = [...map.entries()]
    .sort((a: [number, number], b: [number, number]) => b[1] - a[1])
    .slice(0, 3);
  const result = arr.reduce(
    (prev, curr: [number, number]) => prev * curr[0],
    1,
  );
  // part 2
  const arr2 = [...map.entries()]
    .sort((a: [number, number], b: [number, number]) => a[1] - b[1])
    .slice(0, 3);
  const result2 = arr2.reduce(
    (prev, curr: [number, number]) => prev * curr[0],
    1,
  );
  return { result, result2 };
}
