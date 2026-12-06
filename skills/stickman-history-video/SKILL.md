---
name: stickman-history-video
description: Use when someone wants a stickman history video (a true story from history acted out by stick figures) for YouTube Shorts, TikTok or Instagram Reels. Tests whether the story works with stick figures, lists every name, date and number with the sentence of the source it came from, writes one action a line at about 160 words a minute with the strangest true fact first and the result last, plans what the figures do and what goes on screen for each line, and checks the script with a checker.
---

# Stickman history video

A stickman history video tells a true story with stick figures acting it out on a plain background, with simple props, labels, maps
and dates. The figures have no face to read and no likeness, so the words and the action carry the story. It suits a story where
something physical happens: people build, carry, march, wait, trade or refuse.

This skill writes the script and the scene plan, from a source the person has read, and checks it. It does not draw the video, and
it never adds a fact the source doesn't give.

## Ask first

Use what the person already said. Ask only for what is missing, in one message:

1. The event, or a period or theme to find one in.
2. The source: a link or the pasted text of one good source, such as a museum, an archive, a park service or an encyclopedia. If
   they have none, help them pick the event first, then ask them to find the source before you write a line.
3. The length: 30 seconds is about 80 words, 45 seconds about 120 and 60 seconds about 160, at about 160 words a minute.
4. How they will make it: by hand in a drawing or animation app, or with a tool. It decides whether a map, two sides or a crowd can be
   drawn.

## 1. Test the story

It works with stick figures when all five are yes. If one is no, say which and offer another event or another style.

1. Something physical happens: people build, carry, march, wait, trade or refuse. A story that is mostly an argument or an idea
   leaves little to act out.
2. There are no more than two sides. Two colors are easy to follow on a phone; four are not.
3. It doesn't depend on what anyone looked like. A hat or a tool can show someone's job, but a stick figure can't look like a real
   person.
4. Stick figures won't make it seem like a joke. Use another style for an atrocity or a recent death.
5. It can all be checked in one good source.

## 2. List the claims before writing

Read the source and write every claim the script will make on its own line, with the sentence of the source it came from:

- Copy numbers, dates and quotes exactly, and say "about" when a number is rounded.
- Drop any claim the source doesn't make, however good it sounds.
- Where sources disagree, say so in the script or leave the claim out.
- If it's a legend, say it is one, or leave it out.

This list goes under a "Sources:" line at the end of the script, so the checker can match every name and number in the narration to
it.

## 3. Lay out the beats

Use the beats in [template.md](template.md): the strangest true fact first, the place and the date, the problem, the turn, and the
result last. Keep each short to one event or one decision.

## 4. Write the lines

- Make every line something a figure can do: walk, point, fall, lift, wait. A line with nothing to act out needs a map, a number or
  a close-up instead.
- One idea to a line and one action to a scene.
- Name the topic or a number in the first line, with no greeting.
- Say a date, a place or a number in the line where it happens, once.
- Never invent quotes, thoughts or dialogue. Use only words a good source quotes, and name the speaker; otherwise have the narrator
  say what they did.
- Leave out names the viewer doesn't need to follow the story.
- End on the result and stop. No part two, no ask to follow.

## 5. Plan the screen

Write each line as `line | what the figures do | on screen`:

- **Dates:** show one at a time, as it is said, then clear it.
- **Places:** draw a coast, a river or a border in a line or two, and label only the place the line names.
- **Sides:** give each side one color, and keep it from the first scene to the last.
- **Crowds:** draw a short row of figures with the real number beside it.
- **Years passing:** keep the view still and change one thing in it, such as a flag, a tent or a tree.
- **Each figure:** one mark that tells it apart, such as a hat, a color or something it holds, kept for the whole short.

If the map tells most of the story, it is a map short, not a stickman one.

## 6. Check it

Run the checker on the script, with the length aimed at:

```bash
node check.mjs --seconds 45 script.txt
```

Fix every FAIL. Read each WARN and fix it unless the story has a reason. Run it again until it passes.

## 7. Hand it over

Give the script as a table (the voice says, the figures do, on screen), then the claims list with the source, then the checker's
summary line. Tell the person to look up each line in the source themselves before posting: the list can be wrong too.

If they will post it:

- **AI labels.** YouTube does not ask creators to disclose AI content that is not realistic, so a stick figure short needs no label
  there. TikTok asks for a label on content completely generated or significantly edited by AI, so an AI-made stickman short may
  need one there.
- **Monetization.** YouTube's monetization policies treat content that looks like it's made with a template as generic or
  repetitive, a policy it renamed inauthentic content in July 2025. Research each story and write each script for it, rather than
  swapping names into one template.

Two worked scripts are in the repository's examples folder: the Pig War of 1859 and the 1999 move of the Cape Hatteras Lighthouse,
each with its scene plan and its claims list.
