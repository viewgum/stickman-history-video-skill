# Stickman history video skill

An agent skill that writes stickman history videos: a true story from history acted out by stick figures, for YouTube Shorts,
TikTok and Instagram Reels. It tests whether the story works with stick figures, lists every name, date and number with the
sentence of the source it came from, writes one action a line with the strangest true fact first, plans what the figures do and
what goes on screen, and checks the script with a script checker.

It works in Claude Code, Codex, Gemini CLI, Cursor and other agents that read skills, and in any chat assistant you paste
[SKILL.md](skills/stickman-history-video/SKILL.md) into.

## Which stories work with stick figures

| Works | Doesn't |
|---|---|
| Something physical happens: people build, carry, march, wait, trade or refuse | Mostly an argument or an idea: little to act out |
| One or two sides, one color each | Four sides: hard to follow on a phone |
| A hat or a tool shows who someone is | It depends on what someone looked like |
| One day, one decision or one mistake | An atrocity or a recent death: stick figures make it read as a joke |
| Every claim is in one good source: a museum, an archive, a park service | It rests on a single viral post |

## What is in it

- **The method**: the five-question story test, the claims list, one action a line, dates, places, sides and crowds on screen, and
  what to hand over: [SKILL.md](skills/stickman-history-video/SKILL.md).
- **The template**: five beats (the hook, the setup, the problem, the turn, the result) with what the figure does and what helps on
  screen, word budgets at about 160 words a minute, and a prompt that keeps a chat model to your source:
  [template.md](skills/stickman-history-video/template.md).
- **A script checker**: the length at 160 words a minute, a first line with no greeting, one idea a line, an action for the figures
  in every line, each year on screen as it is said, every number and name in the narration found in your sources list, and no
  invented quotes or thoughts. Node 18 or newer, nothing to install: [check.mjs](skills/stickman-history-video/check.mjs).
- **Two worked scripts**, each with its scene plan, its claims list quoting the source and its checker report:
  [the Pig War of 1859](examples/pig-war.md) (46 seconds) and
  [moving the Cape Hatteras Lighthouse](examples/cape-hatteras-lighthouse.md) (44 seconds). Both are from National Park Service
  pages.

## Install

Claude Code:

```bash
claude plugin marketplace add viewgum/stickman-history-video-skill
claude plugin install stickman-history-video-skill@viewgum-stickman-history
```

Other agents that read skills:

```bash
npx skills add viewgum/stickman-history-video-skill
```

Or copy `skills/stickman-history-video` into your agent's skills folder.

## Use the checker on its own

Write one line of the voice a line, as `line | what the figures do | on screen`, then a `Sources:` line and your claims list:

```text
In 1859, a pig nearly started a war. | A pig digs. A figure runs out and throws up both arms | 1859
...
Sources:
- 1859, June 15: "The crisis came on June 15, 1859, when ..."
```

```bash
node skills/stickman-history-video/check.mjs --seconds 45 my-script.txt
node skills/stickman-history-video/check.mjs --json my-script.txt
cat my-script.txt | node skills/stickman-history-video/check.mjs
```

Each line is PASS, WARN or FAIL. It exits 0 when nothing fails (WARN lines are advice), 1 when something fails and 2 on bad input.
FAIL covers only a script with no lines and the endings a story short never uses (a part two, an ask to follow). The rest are WARN:
the name and number match is a plain text match against your list, so a WARN can mean the list writes the same fact another way
("sixty" for 60). The 22-word line limit and the thought words are this repository's own reading. The checker can't tell whether a
fact is true: look up each line in the source yourself.

## Where it comes from

From ViewGum's guides: [how to make stickman history videos](https://viewgum.com/guides/how-to-make-stickman-history-videos),
with the story test, the Pig War script and the prompt, [how to make stickman videos](https://viewgum.com/guides/how-to-make-stickman-videos),
with the scene plan and the word budgets, and [how to make history shorts](https://viewgum.com/guides/how-to-make-history-shorts),
with the research steps, archive footage and AI labels. Both example scripts' facts are quoted from the National Park Service pages
they name.

## More

- A story told on a map, date by date: [how to make map history shorts](https://viewgum.com/guides/how-to-make-map-history-shorts).
- Tools that make stickman videos, compared by what each one makes and starts from:
  [stickman video generators](https://viewgum.com/compare/stickman-video-generators).
- Other story forms: [viewgum/in-this-town-story-skill](https://github.com/viewgum/in-this-town-story-skill) and
  [viewgum/rules-horror-story-skill](https://github.com/viewgum/rules-horror-story-skill).

## License

[CC BY 4.0](LICENSE). Credit "ViewGum" with a link to this repository.

ViewGum's Stickman makes a narrated vertical short of 15 to 90 seconds from one typed moment, priced before it starts. It follows
one main figure and draws no maps or timelines, so it fits one person acting out one moment: https://viewgum.com/stickman-video-generator
