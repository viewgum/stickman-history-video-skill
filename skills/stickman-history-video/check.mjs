#!/usr/bin/env node
// Checks a stickman history script: lines a figure can act out, the length at about 160 words a minute, each year shown as it is
// said, every number and name in the sources list, no invented quotes or thoughts, and an ending that stops on the result.
// Node 18 or newer, no dependencies.
// Usage: node check.mjs [--seconds 45] [--json] script.txt   (or pipe the script in)
// Script: one narration line a line, optionally "line | what the figures do | on screen", then a "Sources:" line and the list
// of every name, date and number with the sentence of the source it came from.
// Exit 0: no FAIL (WARN lines are advice). Exit 1: at least one FAIL. Exit 2: bad usage or no script.
import { readFileSync, realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const WPM = 160;
export const WORDS_PER_SECOND = WPM / 60;
const LONG_LINE = 22;

const SOURCES_HEAD = /^\s*(?:#+\s*)?(?:sources?|claims?|facts?)\s*:?\s*$/i;
const GREETING = /^(?:hi|hey|hello|welcome\b|today\b|in this video\b|what'?s up\b)/i;
const YEAR = /\b(?:1[0-9]{3}|20[0-9]{2})\b/g;
const NUMBER = /\d[\d,]*(?:\.\d+)?/g;
const QUOTE = /["“”]/;
const THOUGHT = /\b(?:thought|wondered|felt|realized|realised|knew|wanted|hoped|feared|decided in (?:his|her|their) head)\b/i;
const LEGEND = /\blegend (?:says|has it)\b|\bsome say\b|\ballegedly\b|\brumou?r has it\b|\bsupposedly\b/i;
const NEVER = [
  [/\bpart (?:two|2)\b|\bto be continued\b/i, "asks for a part two"],
  [/\bfollow (?:for|me|us)\b|\bsubscribe\b|\blike and (?:share|subscribe)\b|\bhit the like\b/i, "asks the viewer to follow or like"],
];
const NOT_NAMES = new Set("I A An The And But So Then When While After Before By On In At Of For From To Its It This That These Those There Their They He She We You Our His Her Both Each Every One Two Three No Yes Only Even Until Still Now Here".split(" "));

export const wordCount = (text) => (text.match(/[\p{L}\p{N}][\p{L}\p{N}'’.,:-]*/gu) ?? []).length;
const digits = (s) => s.replace(/(\d),(?=\d{3}\b)/g, "$1");

/** The narration rows ({ line, figures, screen }) and the sources text, split at the "Sources:" line. */
export function parse(text) {
  const all = text.split(/\n/);
  const at = all.findIndex((l) => SOURCES_HEAD.test(l));
  const head = at >= 0 ? all.slice(0, at) : all;
  const sources = at >= 0 ? all.slice(at + 1).join("\n") : "";
  const rows = head
    .map((l) => l.trim())
    .filter((l) => /\p{L}/u.test(l) && !l.startsWith("#") && !/^\|?\s*-{3}/.test(l))
    .map((l) => {
      const cells = l.replace(/^\|\s*|\s*\|$/g, "").split(/\s*\|\s*/);
      return { line: cells[0].trim(), figures: (cells[1] ?? "").trim(), screen: (cells[2] ?? "").trim(), scened: cells.length > 1 };
    })
    .filter((r) => !/^(?:the voice says|line)$/i.test(r.line));
  return { rows, sources, hasSources: at >= 0 };
}

/** Runs of capitalized words past the first word of each sentence: the names a viewer will take as fact. */
export function names(line) {
  const out = [];
  for (const sentence of line.split(/(?<=[.!?])\s+/)) {
    const tokens = sentence.match(/[\p{L}\p{N}'’]+/gu) ?? [];
    let run = [];
    const flush = () => {
      const name = run.join(" ").replace(/['’]s$/, "");
      if (name) out.push(name);
      run = [];
    };
    tokens.forEach((t, i) => (i > 0 && /^\p{Lu}/u.test(t) && !NOT_NAMES.has(t) ? run.push(t) : flush()));
    flush();
  }
  return out;
}

/** Every check, in order: { level: "PASS" | "WARN" | "FAIL", check, detail }. `seconds`: the length aimed at, if any. */
export function checkScript(text, { seconds } = {}) {
  const { rows, sources, hasSources } = parse(text);
  const lines = rows.map((r) => r.line);
  const words = lines.reduce((sum, l) => sum + wordCount(l), 0);
  const out = [];
  const add = (level, check, detail) => out.push({ level, check, detail });
  const quote = (s, n = 60) => `"${s.length > n ? `${s.slice(0, n)}...` : s}"`;

  if (!rows.length) {
    add("FAIL", "lines", "no narration lines found: write one line of the voice a line");
    return { words: 0, seconds: 0, lines: 0, results: out };
  }
  add("PASS", "lines", `${rows.length} lines`);

  const est = words / WORDS_PER_SECOND;
  add("PASS", "length", `${words} words, about ${Math.round(est)} seconds at ${WPM} words a minute`);
  if (seconds) {
    const target = Math.round(seconds * WORDS_PER_SECOND);
    const off = Math.abs(words - target) / target;
    add(off <= 0.15 ? "PASS" : "WARN", "length vs target", `aimed at ${seconds} s, about ${target} words; this is ${Math.round(off * 100)}% ${words > target ? "over" : "under"}`);
  }

  add(GREETING.test(lines[0]) ? "WARN" : "PASS", "first line", GREETING.test(lines[0]) ? `opens on a greeting: put the strangest true fact first, ${quote(lines[0])}` : quote(lines[0]));

  const long = lines.filter((l) => wordCount(l) > LONG_LINE);
  add(long.length ? "WARN" : "PASS", "one idea a line", long.length ? `${long.length} line${long.length === 1 ? "" : "s"} over ${LONG_LINE} words (this repository's own limit); split each into one action a line: ${long.map((l) => quote(l, 40)).join(" ")}` : `every line ${LONG_LINE} words or fewer`);

  if (!rows.some((r) => r.scened)) add("WARN", "scene plan", "no scene notes: write each line as \"line | what the figures do | on screen\" so every line has an action");
  else {
    const bare = rows.filter((r) => !r.figures);
    add(bare.length ? "WARN" : "PASS", "scene plan", bare.length ? `${bare.length} line${bare.length === 1 ? "" : "s"} with nothing for the figures to do; give each one action, or a map, a number or a close-up: ${bare.map((r) => quote(r.line, 40)).join(" ")}` : "every line has an action for the figures");
    const unshown = rows.filter((r) => (r.line.match(YEAR) ?? []).some((y) => !r.screen.includes(y)));
    add(unshown.length ? "WARN" : "PASS", "dates on screen", unshown.length ? `show each year on screen as it is said: ${unshown.map((r) => quote(r.line, 40)).join(" ")}` : "every year said is on screen in its line");
  }

  if (!hasSources) add("WARN", "sources", "no \"Sources:\" list: add every name, date and number with the sentence of the source it came from");
  else {
    const src = digits(sources);
    const nums = [...new Set(lines.flatMap((l) => digits(l).match(NUMBER) ?? []).map((n) => n.replace(/[.,]$/, "")))];
    const missingNums = nums.filter((n) => !new RegExp(`(?<![\\d])${n.replace(".", "\\.")}(?![\\d])`).test(src));
    add(missingNums.length ? "WARN" : "PASS", "numbers sourced", missingNums.length ? `not in the sources list: ${missingNums.join(", ")}` : `all ${nums.length} numbers are in the sources list`);
    const found = [...new Set(lines.flatMap(names))];
    const missingNames = found.filter((n) => !sources.includes(n));
    add(missingNames.length ? "WARN" : "PASS", "names sourced", missingNames.length ? `not in the sources list: ${missingNames.join(", ")}` : `all ${found.length} names are in the sources list`);
  }

  const quoted = lines.filter((l) => QUOTE.test(l));
  add(quoted.length ? "WARN" : "PASS", "quotes", quoted.length ? `use only words a good source quotes, and name the speaker: ${quoted.map((l) => quote(l, 50)).join(" ")}` : "no quoted words");
  const thoughts = lines.filter((l) => THOUGHT.test(l));
  add(thoughts.length ? "WARN" : "PASS", "thoughts", thoughts.length ? `a thought or a feeling: keep it only if the source records it, ${thoughts.map((l) => quote(l, 50)).join(" ")}` : "no invented thoughts");
  const legends = lines.filter((l) => LEGEND.test(l));
  if (legends.length) add("WARN", "legend", `told as hearsay: say it is a legend, or leave it out, ${legends.map((l) => quote(l, 50)).join(" ")}`);

  for (const [pattern, what] of NEVER) {
    const hit = lines.find((l) => pattern.test(l));
    if (hit) add("FAIL", "ending", `${what}: end on the result and stop, ${quote(hit, 80)}`);
  }
  return { words, seconds: Math.round(est), lines: rows.length, results: out };
}

function main(argv) {
  const args = argv.slice(2);
  const json = args.includes("--json");
  const at = args.indexOf("--seconds");
  const seconds = at >= 0 ? Number(args[at + 1]) : undefined;
  if (at >= 0 && !(seconds > 0)) {
    console.error("--seconds needs a number, such as 45");
    return 2;
  }
  const file = args.filter((a, i) => !a.startsWith("--") && i !== at + 1)[0];
  let text;
  try {
    text = readFileSync(file ?? 0, "utf8");
  } catch {
    console.error("usage: node check.mjs [--seconds 45] [--json] script.txt (or pipe the script in)");
    return 2;
  }
  if (!text.trim()) {
    console.error("no script given");
    return 2;
  }
  const report = checkScript(text, { seconds });
  if (json) console.log(JSON.stringify(report, null, 2));
  else {
    for (const r of report.results) console.log(`${r.level.padEnd(4)}  ${r.check}: ${r.detail}`);
    const fails = report.results.filter((r) => r.level === "FAIL").length;
    const warns = report.results.filter((r) => r.level === "WARN").length;
    console.log(`\n${fails} FAIL, ${warns} WARN`);
  }
  return report.results.some((r) => r.level === "FAIL") ? 1 : 0;
}

const isMain = (() => {
  try {
    return realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return false;
  }
})();
if (isMain) process.exitCode = main(process.argv);
