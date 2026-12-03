// Name the Group Chat Between You and the Judge AI
// Writes one funny group chat name for the chat between the author and
// the make.fun judge AI to /output/entry.txt.
//
// Revision: "Jury of One (and It's a Robot)" keeps the judge premise but
// lands a real joke — a jury is supposed to be twelve people, here it is
// one robot, and the robot is the one grading you. Short, reads like a
// chat title someone would actually set, and needs no explanation.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Jury of One (and It's a Robot)";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
