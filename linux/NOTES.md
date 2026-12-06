# Teaching notes

## Learner preferences
- Communicates in Vietnamese (often without diacritics); **all lessons and reference material in English**.
- Wants topics split into separate folders inside `tech-knowledge/` to avoid mixing things up. This course lives in `linux/`.
- Wants work committed and pushed to https://github.com/kirothanh/tech-knowledge when done.

## Environment facts (checked 2026-12-06)
- Kubuntu 26.04.1 LTS, bash, Konsole, Kate.
- `ls` etc. are **uutils coreutils** 0.10; `sudo` is **sudo-rs**. Basic behaviour identical to GNU/classic sudo.
- Pre-installed: htop, tree, curl, wget, zip, unzip, nano, fastfetch, plocate, snap.
- Not installed: `tldr` (install package `tealdeer`, run `tldr --update`), ncdu, cowsay.
- No `man cd` (builtin) — lessons use `help cd`.
- `~/.bashrc` already has aliases `ll`, `la`, `l`.

## Course design
- Practice sandbox: `practice/sandbox/` → learner copies to `~/playground` in Lesson 3; later lessons assume `~/playground`.
- Each lesson: warm-up drills from earlier lessons (spacing/interleaving) → knowledge → "Try it in Konsole" steps → drills + quizzes → primary source → ask-the-teacher box.
- Components: `assets/style.css` (all styling), `assets/course.js` (quiz, drill, score, complete button, index ticks). Drills accept answers loosely (quotes, spacing, flag order).
- Quiz answers kept to equal word counts; correct position varied.

## Next session ideas
- Ask which lessons felt hard; write learning records from evidence.
- Candidate Lesson 13+: shell scripting basics, SSH keys, systemctl/journalctl, text processing with sed/awk.
