/* ==========================================================================
   Linux Command Line course: shared interactive components.

   1. Quiz       <div class="quiz">
                   <p class="q">Question?</p>
                   <div class="options">
                     <button>Answer</button>
                     <button data-correct>Answer</button>
                   </div>
                   <p class="why">Explanation, shown after answering.</p>
                 </div>

   2. Drill      <div class="drill">
                   <p class="q">Type the command that ...</p>
                   <ul class="accept"><li>pwd</li><li>...</li></ul>   (hidden)
                   <p class="hint">Shown after the first wrong try.</p>
                 </div>
      Answers are compared loosely: extra spaces, quotes, trailing slashes
      and the order of bundled short flags (-la vs -al vs -l -a) are ignored.

   3. Score      <p class="score"></p>         live "x of y correct" counter
   4. Complete   <button class="complete" data-lesson="0001-...">
                 Remembers finished lessons in localStorage; index.html
                 shows a tick next to them.
   ========================================================================== */

(function () {
  "use strict";

  var STORE = "linux-course:done:";

  /* ---- Command normaliser for drills ----------------------------------- */

  var OPS = /\s*(&&|\|\||\||;|2>&1|&>|>>|2>|>|<)\s*/g;
  var OP_SET = { "&&": 1, "||": 1, "|": 1, ";": 1, "2>&1": 1, "&>": 1, ">>": 1, "2>": 1, ">": 1, "<": 1 };
  var NO_FLAG_MERGE = { find: 1 }; // find uses long single-dash options (-name, -type)

  function canonical(text) {
    var s = String(text)
      .replace(/[‘’“”'"]/g, "") // drop quotes
      .replace(OPS, " $1 ")
      .replace(/\s+/g, " ")
      .trim();
    var tokens = s.split(" ").map(function (t) {
      return t.length > 1 ? t.replace(/\/+$/, "") || "/" : t; // "dir/" -> "dir"
    });

    var out = [];
    var segment = [];
    function flush() {
      if (!segment.length) return;
      var cmd = segment[0];
      if (NO_FLAG_MERGE[cmd]) { out.push.apply(out, segment); segment = []; return; }
      var flags = {};
      var rest = [];
      segment.slice(1).forEach(function (t) {
        if (/^-[A-Za-z]+$/.test(t)) t.slice(1).split("").forEach(function (f) { flags[f] = 1; });
        else rest.push(t);
      });
      out.push(cmd);
      var letters = Object.keys(flags).sort().join("");
      if (letters) out.push("-" + letters);
      out.push.apply(out, rest);
      segment = [];
    }
    tokens.forEach(function (t) {
      if (OP_SET[t]) { flush(); out.push(t); } else segment.push(t);
    });
    flush();
    return out.join(" ");
  }

  /* ---- Score ----------------------------------------------------------- */

  function updateScore() {
    var el = document.querySelector(".score");
    if (!el) return;
    var items = document.querySelectorAll(".quiz, .drill");
    var right = document.querySelectorAll('.quiz[data-result="right"], .drill[data-result="right"]').length;
    var done = document.querySelectorAll(".quiz[data-result], .drill[data-result]").length;
    el.textContent = done === 0
      ? items.length + " practice items on this page. Try them all from memory first."
      : right + " of " + items.length + " correct on the first try · " + (items.length - done) + " left";
  }

  /* ---- Quizzes --------------------------------------------------------- */

  document.querySelectorAll(".quiz").forEach(function (quiz) {
    var buttons = quiz.querySelectorAll(".options button");
    var why = quiz.querySelector(".why");
    buttons.forEach(function (btn) {
      btn.type = "button";
      btn.addEventListener("click", function () {
        if (quiz.classList.contains("answered")) return;
        quiz.classList.add("answered");
        var ok = btn.hasAttribute("data-correct");
        quiz.dataset.result = ok ? "right" : "wrong";
        buttons.forEach(function (b) {
          b.disabled = true;
          if (b.hasAttribute("data-correct")) b.classList.add("right");
        });
        if (!ok) btn.classList.add("wrong");
        var fb = document.createElement("p");
        fb.className = "feedback " + (ok ? "ok" : "no");
        fb.textContent = ok ? "✓ Correct." : "✗ Not quite. The green answer is right.";
        quiz.insertBefore(fb, why || null);
        updateScore();
      });
    });
  });

  /* ---- Drills ---------------------------------------------------------- */

  document.querySelectorAll(".drill").forEach(function (drill) {
    var list = drill.querySelector(".accept");
    var answers = list ? Array.prototype.map.call(list.querySelectorAll("li"), function (li) { return li.textContent; }) : [];
    var accepted = answers.map(canonical);

    var row = document.createElement("div");
    row.className = "drill-row";
    row.innerHTML =
      '<span class="ps1">$</span>' +
      '<input type="text" spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="Type the command, then press Enter">' +
      '<button type="button" class="check">Check</button>' +
      '<button type="button" class="reveal" hidden>Show answer</button>';
    var out = document.createElement("p");
    out.className = "feedback";
    var hint = drill.querySelector(".hint");
    drill.insertBefore(row, hint || null);
    drill.insertBefore(out, hint || null);

    var input = row.querySelector("input");
    var reveal = row.querySelector(".reveal");
    var misses = 0;

    function check() {
      if (drill.classList.contains("solved")) return;
      var value = input.value;
      if (!value.trim()) return;
      if (accepted.indexOf(canonical(value)) !== -1) {
        drill.classList.add("solved");
        if (!drill.dataset.result) drill.dataset.result = "right";
        out.className = "feedback ok";
        out.textContent = "✓ Correct." + (answers.length > 1 ? "  Also accepted: " + answers.filter(function (a) { return canonical(a) !== canonical(value); }).slice(0, 3).join("   ·   ") : "");
        input.disabled = true;
        reveal.hidden = true;
      } else {
        misses += 1;
        if (!drill.dataset.result) drill.dataset.result = "wrong";
        drill.classList.add("missed");
        out.className = "feedback no";
        out.textContent = "✗ Not quite. Try again" + (misses >= 2 ? ", or reveal the answer." : ".");
        if (misses >= 2) reveal.hidden = false;
      }
      updateScore();
    }

    input.addEventListener("keydown", function (e) { if (e.key === "Enter") check(); });
    row.querySelector(".check").addEventListener("click", check);
    reveal.addEventListener("click", function () {
      out.className = "feedback no";
      out.textContent = "Answer: " + answers[0] + "   (type it yourself to lock it in)";
      if (!drill.dataset.result) drill.dataset.result = "wrong";
      input.focus();
      updateScore();
    });
  });

  /* ---- "Mark lesson complete" ------------------------------------------ */

  document.querySelectorAll("button.complete").forEach(function (btn) {
    var key = STORE + btn.dataset.lesson;
    function paint() {
      var done = localStorage.getItem(key) === "1";
      btn.classList.toggle("done", done);
      btn.textContent = done ? "✓ Lesson complete" : "Mark lesson complete";
    }
    btn.type = "button";
    btn.addEventListener("click", function () {
      localStorage.setItem(key, localStorage.getItem(key) === "1" ? "0" : "1");
      paint();
    });
    paint();
  });

  /* ---- Index page: show ticks for finished lessons --------------------- */

  document.querySelectorAll("[data-status-for]").forEach(function (el) {
    if (localStorage.getItem(STORE + el.dataset.statusFor) === "1") el.textContent = "✓ done";
  });

  updateScore();

  /* Exposed for testing in the browser console: LinuxCourse.canonical("ls -al") */
  window.LinuxCourse = { canonical: canonical };
})();
