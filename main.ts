// One-Line Tech Roast — entry for make.fun bounty
// u-hamsyh-one-line-tech-roast-9db19b54 ("One-Line Tech Roast").
//
// The program writes a single roast line to /output/entry.txt.
// Gate: the file must be UTF-8 text of 1 to 160 characters, not only
// whitespace. The roast below targets autocomplete: a specific,
// recognisable piece of everyday tech, with a three-beat escalation
// (sentence -> apology -> resignation) and a snap final clause.
// "Resignation" beats "career" as the third beat: a single high-stakes
// document autocomplete could ruin, so the escalation lands harder.

import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "Autocomplete finished my sentence, my apology, and my resignation — all wrong, all confident.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
console.log(ROAST);
