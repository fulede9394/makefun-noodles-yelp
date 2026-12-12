// Steam curls off the mug like a tiny white flag of surrender.
// Serves the packet's one-line review into the entry file, still steaming.
import fs from "node:fs";
import path from "node:path";

const packetVerdict = {
  servingPath: process.env.MAKEFUN_OUTPUT_DIR
    ? path.join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt")
    : "/output/entry.txt",
  characterCap: 199,
  review:
    "2 stars: third packet this week, boiled at 2:07 in the unwashed mug while you whispered 'last one' — I'm not dinner, I'm your emergency contact, and I only have three minutes.",
};

function validate(candidate: string, cap: number): string {
  const trimmed = candidate.trim();
  if (trimmed.length === 0) {
    throw new Error("review must not be empty");
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("review must stay on one line");
  }
  if ([...trimmed].length > cap) {
    throw new Error(`review exceeds ${cap} characters`);
  }
  return trimmed;
}

function serveReview(): void {
  const text = validate(packetVerdict.review, packetVerdict.characterCap);
  fs.mkdirSync(path.dirname(packetVerdict.servingPath), { recursive: true });
  fs.writeFileSync(packetVerdict.servingPath, `${text}\n`, "utf8");
}

serveReview();
