import path from "node:path";
import { getValuesFromFile } from "../shared/getValuesFromFile.ts";

export async function solution() {
  const __dirname = import.meta.dirname;
  const filePath = path.resolve(__dirname, "input.txt");
  const values = await getValuesFromFile(filePath);
  let counter = 0;
  let curr = 0;
  let map = {
    r: 0,
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5,
  };
  const str = values[0];
  for (let x = 0; x < str.length; x++) {
    let target = map[str[x] as keyof typeof map];
    let distance = target - curr;
    if (distance < 0) {
      distance += 6;
    } else if (distance === 0) {
      distance = 6;
    }
    counter += distance;
    curr = target;
  }
  return counter;
}
