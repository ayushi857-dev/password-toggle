    const pass = document.getElementById("pass");
    const toggle = document.getElementById("toggle");
    const hint = document.getElementById("hint");
    const meter = [...document.querySelectorAll("#meter i")];
    const wrap = document.getElementById("passWrap");

    toggle.addEventListener("click", () => {
      const show = pass.type === "password";
      pass.type = show ? "text" : "password";
      toggle.classList.toggle("on", show);
      toggle.querySelector(".eye").textContent = show ? "🙈" : "👁";
      toggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
      pass.focus();
    });

    function score(v) {
      let s = 0;
      if (v.length >= 8) s++;
      if (/[a-z]/.test(v) && /[A-Z]/.test(v)) s++;
      if (/\d/.test(v)) s++;
      if (/[^A-Za-z0-9]/.test(v)) s++;
      return s;
    }
    const colors = ["#f43f5e","#fb923c","#facc15","#34d399"];
    const names = ["Very weak","Weak","Fair","Strong"];

    pass.addEventListener("input", () => {
      const v = pass.value;
      const s = v ? Math.max(1, score(v)) : 0;
      meter.forEach((bar, i) => bar.style.background = i < s ? colors[s - 1] : "");
      hint.textContent = v ? `Strength: ${names[s - 1]}` : "";
    });

    document.getElementById("form").addEventListener("submit", e => {
      e.preventDefault();
      const user = document.getElementById("user");
      const bad = !user.value.trim() || pass.value.length < 6;
      wrap.classList.toggle("bad", pass.value.length < 6);
      wrap.classList.remove("bad"); void wrap.offsetWidth;
      if (bad) {
        wrap.classList.add("bad");
        hint.style.color = "var(--bad)";
        hint.textContent = !user.value.trim() ? "Please enter your username." : "Password must be at least 6 characters.";
        return;
      }
      hint.style.color = "var(--ok)";
      hint.textContent = "Signed in (demo) ✓";
    });
  
