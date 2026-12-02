const fs = require("fs");
const path = require("path");

const NAME = "Vermilion Verdict";

if (typeof NAME !== "string" || NAME.length < 1 || NAME.length > 60 || NAME.trim().length === 0) {
  throw new Error("entry name must be 1-60 non-blank characters");
}
const wordCount = NAME.trim().split(/\s+/).length;
if (wordCount < 1 || wordCount > 3) {
  throw new Error("entry name must be 1-3 words");
}
if (NAME !== NAME.trim() || NAME.includes("\n")) {
  throw new Error("entry name must be a single line with no surrounding whitespace");
}

const outDir = "/output";
// A restrictive umask (e.g. 027) would mask mkdir's 0755 down to 0750,
// so set the process umask to 022 first; this is not a chmod on /output.
try { process.umask(0o022); } catch (e) {}
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = path.join(outDir, "entry.txt");
fs.writeFileSync(outFile, NAME, "utf8");
try {
  fs.chmodSync(outFile, 0o644);
} catch (e) {
  // Sandbox quirk: a failed file chmod must never fail the run.
}
