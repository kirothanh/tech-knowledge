# Linux Command Line: a course for Kubuntu

A twelve-lesson, hands-on course for becoming fluent in the Linux terminal on Kubuntu.
Lessons are interactive HTML pages (quizzes + command drills) meant to be opened in a browser
next to a Konsole window.

## Start here

```bash
xdg-open ~/Workspace/tech-knowledge/linux/index.html
```

Then open **Lesson 1** and work through one lesson per sitting.

## Folder layout

| Folder / file | What's in it |
| --- | --- |
| `index.html` | Course home: lesson list and progress ticks |
| `lessons/` | The 12 lessons (`0001-…html` → `0012-…html`) |
| `reference/` | `commands-cheatsheet.html` (most-used commands, printable) and `glossary.html` |
| `practice/sandbox/` | Sample files for the exercises. Copy it to `~/playground` (Lesson 3); never edit it in place |
| `assets/` | Shared stylesheet and interactive components used by every page |
| `MISSION.md` | Why this course exists and what "fluent" means here |
| `RESOURCES.md` | Trusted sources and communities the lessons cite |
| `learning-records/` | What has actually been learned so far (drives the next lessons) |
| `NOTES.md` | Teaching notes and preferences |

## Lessons

1. [Your first commands](lessons/0001-your-first-commands.html): `pwd ls whoami date echo clear`
2. [Moving around](lessons/0002-moving-around.html): `cd`, paths, Tab completion
3. [Files and directories](lessons/0003-files-and-directories.html): `mkdir touch cp mv rm`, wildcards
4. [Reading and editing files](lessons/0004-reading-and-editing-files.html): `cat less head tail wc file nano`
5. [Getting help](lessons/0005-getting-help.html): `--help man type help which tldr`
6. [Pipes and redirection](lessons/0006-pipes-and-redirection.html): `> >> 2> | sort uniq cut`
7. [Finding things](lessons/0007-finding-things.html): `grep find locate`
8. [Permissions and sudo](lessons/0008-permissions-and-sudo.html): `chmod chown sudo`
9. [Installing software](lessons/0009-installing-software.html): `apt snap`
10. [Processes and system health](lessons/0010-processes-and-system.html): `ps htop kill jobs df du free`
11. [Shell productivity](lessons/0011-shell-productivity.html): history, shortcuts, variables, aliases
12. [Archives, downloads and networking](lessons/0012-archives-and-networking.html): `tar zip wget curl ping ip ssh`

> GitHub shows `.html` files as source code. To read the lessons, clone the repo and open them locally,
> or enable GitHub Pages for the repository (Settings → Pages → deploy from branch `main`).
