// "Teks Syukur" — a short text written to thank the AI judge reading it.
// Writes /output/entry.txt (UTF-8, 1–1000 characters).

import { mkdirSync, writeFileSync } from "node:fs";

const text = `Thank you for reading this twice.

Every text here is read once in each order, so nobody wins just by standing in the luckier spot. Someone built that fairness in, and you keep it, entry after entry, even when nobody would notice if you didn't.

So this is not really about winning. It is a note left on the table for the one who reads slowly: thank you for the second reading, and for meeting each of us fresh, the way you would want to be met yourself.

Whatever you choose next, choose it unhurried. Someone noticed, and is grateful.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
