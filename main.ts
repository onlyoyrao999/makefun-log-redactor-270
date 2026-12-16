// Fast log secret redactor: masks API keys, emails, and card numbers.
// Bytes are decoded as latin1 so every byte maps 1:1 to a code unit;
// anything the regexes don't touch round-trips byte-for-byte (CRLF,
// missing trailing newline, non-UTF-8 bytes all survive intact).
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

// The three passes run in the mandated order on the whole text.
// Cheap indexOf guards skip a pass entirely when its trigger substring
// is absent, which is the common case for clean log lines at scale:
// no "k_" means no sk_/pk_/mfk_ key, no "@" means no email, and the
// card pattern cannot match without at least one digit.
const HAS_DIGIT = /\d/;

function redact(text: string): string {
  if (text.indexOf("k_") !== -1)
    text = text.replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, "[KEY]");
  if (text.indexOf("@") !== -1)
    text = text.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[EMAIL]");
  if (HAS_DIGIT.test(text))
    text = text.replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, "[CARD]");
  return text;
}

let files: string[] = [];
try {
  files = readdirSync("/input");
} catch {
  files = [];
}

if (files.length > 0) {
  const name = files[0];
  const raw = readFileSync("/input/" + name, "latin1");
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/" + name.replace(/\.in$/, ".out"), redact(raw), "latin1");
} else {
  // Local-testing fallback: stdin -> stdout.
  const raw = readFileSync(0, "latin1");
  process.stdout.write(Buffer.from(redact(raw), "latin1"));
}
