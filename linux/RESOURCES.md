# Linux Command Line Resources

## Knowledge

- [Tutorial: "The Linux command line for beginners" (Canonical / Ubuntu)](https://ubuntu.com/tutorials/command-line-for-beginners)
  Official Ubuntu beginner tutorial; matches Kubuntu exactly. Use for: first contact, a second explanation of Lessons 1–3.
- [Book: _The Linux Command Line_ by William Shotts (free)](https://linuxcommand.org/tlcl.php)
  The best single book on the shell, from first commands to scripting. Use for: going deeper on any lesson; chapters on networking and archiving.
- [Website: LinuxCommand.org "Learning the Shell" by William Shotts](https://linuxcommand.org/lc3_learning_the_shell.php)
  Short online chapters: [shell](https://linuxcommand.org/lc3_lts0010.php), [navigation](https://linuxcommand.org/lc3_lts0020.php), [looking around](https://linuxcommand.org/lc3_lts0030.php), [guided tour](https://linuxcommand.org/lc3_lts0040.php), [manipulating files](https://linuxcommand.org/lc3_lts0050.php), [working with commands](https://linuxcommand.org/lc3_lts0060.php), [I/O redirection](https://linuxcommand.org/lc3_lts0070.php), [expansion](https://linuxcommand.org/lc3_lts0080.php), [permissions](https://linuxcommand.org/lc3_lts0090.php), [job control](https://linuxcommand.org/lc3_lts0100.php). Use for: primary source of Lessons 2–5, 6, 8, 10, 11.
- [Course: MIT "The Missing Semester of Your CS Education"](https://missing.csail.mit.edu/2020/course-shell/)
  Lecture videos + notes. Use for: [shell tools](https://missing.csail.mit.edu/2020/shell-tools/) (find/grep), [data wrangling](https://missing.csail.mit.edu/2020/data-wrangling/) (pipes), [command-line environment](https://missing.csail.mit.edu/2020/command-line/) (jobs, aliases, dotfiles).
- [Docs: Ubuntu "Package management"](https://documentation.ubuntu.com/server/how-to/software/package-management/)
  Official apt guide. Use for: Lesson 9 and any apt question.
- [Man pages: manpages.ubuntu.com](https://manpages.ubuntu.com/) and [man7.org](https://man7.org/linux/man-pages/)
  Authoritative option references (e.g. [apt(8)](https://manpages.ubuntu.com/manpages/noble/man8/apt.8.html), [grep(1)](https://man7.org/linux/man-pages/man1/grep.1.html), [find(1)](https://man7.org/linux/man-pages/man1/find.1.html), [chmod(1)](https://man7.org/linux/man-pages/man1/chmod.1.html), [ps(1)](https://man7.org/linux/man-pages/man1/ps.1.html), [kill(1)](https://man7.org/linux/man-pages/man1/kill.1.html), [tar(1)](https://man7.org/linux/man-pages/man1/tar.1.html)). Use for: exact option behaviour. On the learner's machine, `--help` is the final truth (uutils coreutils).
- [Standard: Filesystem Hierarchy Standard 3.0](https://refspecs.linuxfoundation.org/FHS_3.0/fhs/index.html) and [Ubuntu: Linux Filesystem Tree Overview](https://help.ubuntu.com/community/LinuxFilesystemTreeOverview)
  Use for: "what is this directory for?"
- [Handbook: KDE Konsole](https://userbase.kde.org/Konsole)
  Use for: Konsole features (tabs, splits, profiles, shortcuts).
- [Tool: tldr pages](https://tldr.sh/) and [explainshell.com](https://explainshell.com/)
  Example-first help and command-line dissection. Use for: quick recall; understanding pasted commands.

## Wisdom (Communities)

- [Ask Ubuntu](https://askubuntu.com/)
  Strongly moderated Q&A (Stack Exchange) for Ubuntu and flavours incl. Kubuntu. Use for: precise "how do I / why does" questions; search before asking.
- [r/linux4noobs](https://www.reddit.com/r/linux4noobs/)
  Beginner-friendly subreddit. Use for: "is this normal?" questions and general advice.
- [Ubuntu Discourse](https://discourse.ubuntu.com/) and [KDE Discuss](https://discuss.kde.org/)
  Official forums. Use for: Kubuntu/KDE desktop issues and release-specific news.
- [OverTheWire: Bandit](https://overthewire.org/wargames/bandit/)
  Terminal puzzle game played over SSH. Use for: real-world-style practice after Lesson 12.

## Gaps

- No high-trust Vietnamese-language resource selected yet (learner reads English fine; revisit if wanted).
- Ubuntu 26.04-specific changes (uutils coreutils, sudo-rs) are only lightly covered by the sources above; check `--help` on the machine.
