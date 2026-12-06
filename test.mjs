// Tests for the script checker and the examples. Run: node test.mjs (Node 18 or newer, no dependencies).
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";

import { checkScript, names, parse, wordCount, WORDS_PER_SECOND } from "./skills/stickman-history-video/check.mjs";

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const CHECK = here("./skills/stickman-history-video/check.mjs");
const run = (args, input, script = CHECK) => spawnSync(process.execPath, [script, ...args], { input, encoding: "utf8" });
const script = (file) => readFileSync(here(file), "utf8").split("```text\n")[1].split("\n```")[0];
const level = (report, check) => report.results.find((r) => r.check === check)?.level;
const SHORT = "In 1859, a pig nearly started a war. | A pig digs | 1859\nThe only casualty was the pig. | Both take off their hats | The garden\n\nSources:\n- 1859: \"The crisis came on June 15, 1859.\"\n";
let passed = 0;
const test = (name, fn) => {
  fn();
  passed += 1;
  console.log(`ok - ${name}`);
};

test("both examples pass with no FAIL and no WARN at 45 seconds, and their tables match the script", () => {
  for (const [file, lines, words] of [["./examples/pig-war.md", 10, 122], ["./examples/cape-hatteras-lighthouse.md", 10, 117]]) {
    const text = script(file);
    const report = checkScript(text, { seconds: 45 });
    assert.deepEqual(report.results.filter((r) => r.level !== "PASS"), [], file);
    assert.equal(report.lines, lines, file);
    assert.equal(report.words, words, file);
    assert.equal(run(["--seconds", "45"], text).status, 0, file);
    const page = readFileSync(here(file), "utf8");
    for (const row of parse(text).rows) assert.ok(page.includes(`| ${row.line} | ${row.figures} | ${row.screen} |`), `${file}: ${row.line}`);
  }
});

test("a script with no lines fails; a part two or an ask to follow fails", () => {
  assert.equal(level(checkScript("Sources:\n- 1859\n"), "lines"), "FAIL");
  assert.equal(run([], "Sources:\n- nothing\n").status, 1);
  for (const line of ["Part two tomorrow.", "Follow for more history."]) {
    const report = checkScript(`In 1859, a pig nearly started a war. | A pig digs | 1859\n${line} | A wave | Nothing\n`);
    assert.equal(level(report, "ending"), "FAIL", line);
  }
});

test("numbers and names are matched to the sources list, with or without thousands commas", () => {
  assert.equal(level(checkScript(SHORT), "numbers sourced"), "PASS");
  const missing = checkScript("In 1859, 461 Americans camped on San Juan Island. | A row | 1859\n\nSources:\n- \"In 1859, Americans camped there.\"\n");
  assert.equal(level(missing, "numbers sourced"), "WARN");
  assert.match(missing.results.find((r) => r.check === "numbers sourced").detail, /461/);
  assert.equal(level(missing, "names sourced"), "WARN");
  assert.equal(level(checkScript("They moved it 2,900 feet. | Push | Nothing\n\nSources:\n- \"relocated 2900 feet\"\n"), "numbers sourced"), "PASS");
  assert.equal(level(checkScript("In 1859, a pig nearly started a war. | A pig digs | 1859\n"), "sources"), "WARN");
  assert.deepEqual(names("On June 15, an American shot a pig. It belonged to the Hudson's Bay Company."), ["June", "American", "Hudson's Bay Company"]);
});

test("scene plan: a line with no action warns, and a year not on screen warns", () => {
  assert.equal(level(checkScript("In 1859, a pig nearly started a war.\n"), "scene plan"), "WARN");
  const bare = checkScript("In 1859, a pig nearly started a war. |  | 1859\nThen it ended. | They bow | Nothing\n");
  assert.equal(level(bare, "scene plan"), "WARN");
  const unshown = checkScript("In 1859, a pig nearly started a war. | A pig digs | A pig\n");
  assert.equal(level(unshown, "dates on screen"), "WARN");
  assert.equal(level(checkScript(SHORT), "dates on screen"), "PASS");
});

test("a greeting, a long line, a quote, a thought and a legend each warn", () => {
  const report = checkScript([
    "Hey guys, today we look at a pig. | A wave | Nothing",
    "The farmer was angry and shouted, \"Get off my land!\" | He shouts | Nothing",
    "He thought the war would never end. | He sits | Nothing",
    "Legend says the pig was named Lucky. | A pig | Nothing",
    `${"The soldiers marched ".repeat(8)}home. | They march | Nothing`,
  ].join("\n"));
  for (const check of ["first line", "quotes", "thoughts", "legend", "one idea a line"]) assert.equal(level(report, check), "WARN", check);
  assert.ok(!report.results.some((r) => r.level === "FAIL"));
});

test("pace: 160 words a minute, and a far target warns", () => {
  assert.equal(WORDS_PER_SECOND, 160 / 60);
  const report = checkScript(`${"The soldiers waited by the water. | They wait | Nothing\n".repeat(30)}`, { seconds: 45 });
  assert.equal(report.seconds, Math.round(report.words / WORDS_PER_SECOND));
  assert.equal(level(report, "length vs target"), "WARN");
  assert.equal(wordCount("By August 31, 461 Americans camped."), 6);
});

test("bad usage exits 2, json is parseable, and the checker runs through a symlink", () => {
  assert.equal(run(["--seconds", "x"], SHORT).status, 2);
  assert.equal(run([], "   \n").status, 2);
  assert.equal(JSON.parse(run(["--json"], SHORT).stdout).lines, 2);
  const dir = mkdtempSync(join(tmpdir(), "stickman-history-"));
  try {
    const link = join(dir, "check.mjs");
    symlinkSync(CHECK, link);
    const out = run([], SHORT, link);
    assert.equal(out.status, 0);
    assert.match(out.stdout, /0 FAIL/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

console.log(`\n${passed} tests passed`);
