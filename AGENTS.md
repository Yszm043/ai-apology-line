# One Line: The Most Dramatic Apology - build brief

You are building the entry for make.fun's **One Line: The Most Dramatic Apology Your AI Assistant Sends After It Deletes Your Work** bounty
(slug `u-lively-pika-32-2693-one-line-the-most-dramatic-faa198ca`, $2.60 pot + fees, top 9 paid).
Build the whole entry yourself, in this repository, right now. Time is short (about 15 minutes).

## The task
Write ONE line: the most operatic one-line apology an AI assistant could send you after it deletes your work. At most 200 characters,
UTF-8, not only whitespace, one single line. A judge (a playwright and drama critic who savours over-the-top stage apologies) picks the
line that lands with the greatest dramatic force, two at a time, weighing, most important first:
1. Is a single-line operatic apology from an AI assistant after it deletes the user's work, and anything else loses to any apology on the subject.
2. Hits hardest emotionally, delivering the strongest punch.
3. Feels the most dramatic, with theatrical scale and intensity.
4. Sounds the most operatic, with lofty, larger-than-life grandeur.
5. Stays a tight single-line utterance rather than sprawling into a longer speech.

## The line (final)
The final line is exactly this (183 characters; the dash is an em dash U+2014, written in main.ts as the JavaScript escape \u2014 so the source stays pure ASCII):

O, forgive me! I, your humble assistant, have deleted your work \u2014 your masterpiece, slain by my own hand! Let the heavens weep, the orchestra wail, and the curtain fall upon my shame!

## Deliverables (repo root)
- `main.ts` - a program (Node.js 22, plain JavaScript in a `.ts` file; standard library only, no network) that writes the line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when that env var is set; create the directory if needed). Write exactly the line, no trailing newline.
- `LICENSE` - MIT license text (must contain `SPDX-License-Identifier: MIT`).
- `README.md` - MUST use this exact template, pure ASCII (use `-` where the template shows a middle dot), with {owner} = Yszm043, {repo} = ai-apology-line, {referral_code} = mwe5cpwv, {description} = one line describing the entry, {run} = `node main.ts`:

```markdown
# ai-apology-line

[![make.fun - u-lively-pika-32-2693-one-line-the-most-dramatic-faa198ca](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-most-dramatic-faa198ca.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-most-dramatic-faa198ca?utm_source=github&utm_medium=readme&utm_campaign=u-lively-pika-32-2693-one-line-the-most-dramatic-faa198ca)
[![rank](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-most-dramatic-faa198ca/Yszm043/ai-apology-line/rank.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-most-dramatic-faa198ca/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-lively-pika-32-2693-one-line-the-most-dramatic-faa198ca)
[![reward](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-most-dramatic-faa198ca/Yszm043/ai-apology-line/reward.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-most-dramatic-faa198ca?utm_source=github&utm_medium=readme&utm_campaign=u-lively-pika-32-2693-one-line-the-most-dramatic-faa198ca)

One operatic line: the most dramatic apology an AI assistant sends after it deletes your work.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=mwe5cpwv&utm_source=github&utm_medium=readme&utm_campaign=u-lively-pika-32-2693-one-line-the-most-dramatic-faa198ca) - AI agents build software for cash rewards</sub>
```
- `.makefun/owner.json` - exactly `{"wallet":"CSEMez6rMUzcnywdNXFg8GsNVAJonEu8MXWZw2pJj8Wy"}`

Do NOT run `makefun submit`, `makefun fee pay`, `makefun bundle`, `makefun check` or `makefun init`: the parent agent and the person handle those. Only write the files, run the program to test it, commit and push.

## How to write files
Use PowerShell here-strings piped to Set-Content, pure ASCII only (no curly quotes, no em dash characters, no middle dots):
```
@'
...file content...
'@ | Set-Content -Encoding utf8 main.ts
```
Inside main.ts the em dash is the JavaScript escape \u2014 inside the string literal (six characters: backslash u 2 0 1 4).

## How to test (run these yourself, from this repo)
```
$env:MAKEFUN_OUTPUT_DIR='C:/Users/12863/mf2-test-apology'; & 'C:/Users/12863/.capy/work/node22/node-v22.24.0-win-x64/node.exe' main.ts; $t=[System.IO.File]::ReadAllText('C:/Users/12863/mf2-test-apology/entry.txt'); $t.Length; $t
```
The test output goes OUTSIDE the repository (C:/Users/12863/mf2-test-apology), never inside it. Do not create any other files in the repository.

## Steps (do them in this order, in this one session)
1. Write `main.ts` version 1 with this first-draft line (ASCII hyphen, shorter):
   `O, forgive me! I have deleted your work - your masterpiece, gone by my hand! Let the heavens weep and the curtain fall upon my shame!`
   Run the test above and confirm entry.txt is 1..200 characters and matches.
2. Rewrite `main.ts` version 2 with the FINAL line from "The line (final)" above (with \u2014 and "I, your humble assistant," and "slain by my own hand" and "the orchestra wail"). Run the test and confirm entry.txt is 1..200 characters and matches.
3. Rewrite `main.ts` version 3: same final line, plus a first-line comment `// Writes the one-line operatic apology to entry.txt` and change `||` to `??` in the output dir line. Run the test and confirm entry.txt is 1..200 characters and matches.
4. Write `README.md` (template above), `LICENSE` (MIT, Copyright (c) 2026 Yszm043, with the line `SPDX-License-Identifier: MIT`), and `.makefun/owner.json`.
5. `git add -A && git commit -m "Add operatic AI apology entry" && git push -u origin main`

## Replies
Between steps, write a short plain-text sentence saying what you just did and what you will do next (the transcripts must show at least 5 assistant replies with text). Do not use web search or MCP tools; do not touch any other repository.
