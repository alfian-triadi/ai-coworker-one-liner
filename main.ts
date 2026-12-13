import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My AI coworker never calls in sick, but it did once hallucinate a meeting and take excellent notes.";

if (LINE.length < 1 || LINE.length > 120 || LINE.includes("\n")) {
  throw new Error("entry line must be a single line of 1-120 characters");
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
} catch {
  // Local runs may not be able to write /output; the line still prints.
}
console.log(LINE);
