const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const motion = document.documentElement.classList.contains("motion");
window.homeReady = true;
const later = (ms, fn) => setTimeout(fn, motion ? ms : 0);
const seen = (els, fn, options) => {
  if (!("IntersectionObserver" in window)) return els.forEach((el) => fn(el, true));
  const o = new IntersectionObserver((list) => list.forEach((e) => fn(e.target, e.isIntersecting, e, o)), options);
  els.forEach((el) => o.observe(el));
};

/* Things only move while someone can see them. */
if (motion) seen($$(".fun li,.box"), (el, on) => el.classList.toggle("live", on));

/* Doodles draw themselves, then wipe away for good once they've done their job. */
seen($$(".doodle:not(.turn-d)"), (el, on, e, o) => { if (on) { el.classList.add("on"); o?.unobserve(el); } }, { rootMargin: "0px 0px -18% 0px" });
const wipe = (el) => el.classList.add("on", "gone");

const roar = (el) => {
  el.classList.remove("roaring");
  void el.offsetWidth;
  el.classList.add("roaring");
  clearTimeout(el.quiet);
  el.quiet = setTimeout(() => el.classList.remove("roaring"), 1000);
};

/* Set a goal, tick it, and Agu comes to look. */
{
  const box = $("[data-try]"), form = $("form", box), input = $("input", box), goal = $("[data-tick]", box), mate = $(".mate", box);
  const says = $("[data-says]", box), agu = $("[data-agu]", box), count = $("[data-count]", box), hello = $("[data-hello]", box);
  const hour = new Date().getHours();
  hello.textContent = hour < 12 ? "Good morning." : hour < 17 ? "Good afternoon." : "Good evening.";
  // The week further down follows the goal they set here.
  const weeks = {
    jobs: ["Two job applications. I’ve been saying it since October.", "How are the applications?", "One’s in. The other wants a cover letter.", "Send me a rough one tonight.", "Both sent this morning."],
    run: ["Three runs. I’ve been saying it since October.", "How are the runs?", "One. Then it rained.", "It’s dry tomorrow. Text me when you’re out.", "Third one this morning. My legs hate you."],
  };
  let text = "";
  const place = (x = agu.spot) => {
    const on = x === goal ? goal : mate, a = on.getBoundingClientRect(), b = box.getBoundingClientRect();
    agu.style.left = `${a.right - b.left - 19 - agu.offsetWidth}px`;
    agu.style.top = `${a.top - b.top - 1 - agu.offsetWidth * (150 / 336)}px`;
    agu.spot = on;
    agu.classList.add("here");
  };
  place(mate);
  if ("ResizeObserver" in window) new ResizeObserver(() => place()).observe(box);
  const say = (line) => {
    const p = says.parentElement;
    p.classList.add("wait");
    later(800, () => { says.textContent = line; p.classList.remove("wait"); });
  };
  const typing = () => box.classList.toggle("typing", input.value.trim() !== "");
  const set = (value, kind) => {
    text = value.replace(/\s+/g, " ").trim();
    if (!text) return input.focus();
    wipe($(".try-d", box));
    $("[data-goal]", box).textContent = text;
    goal.setAttribute("aria-label", `${text}. Tick when it’s done`);
    goal.setAttribute("aria-pressed", "false");
    form.hidden = true;
    goal.hidden = false;
    box.dataset.state = "set";
    count.textContent = "0 of 1 done.";
    say("I’ll ask you on Wednesday.");
    goal.focus({ preventScroll: true });
    if (motion) box.pulse = $("i", goal).animate([{ boxShadow: "0 0 0 0 rgba(136,180,155,.6)" }, { boxShadow: "0 0 0 14px rgba(136,180,155,0)" }], { duration: 1300, iterations: 4, delay: 900 });
    if (kind !== "case") {
      const lines = weeks[kind] || [`${text}. I’ve been saying it since October.`, `How’s “${text}” going?`, "Haven’t touched it. I keep planning it.", "Stop planning. Do twenty minutes tonight, then tell me.", "Done. This morning."];
      [..."abcde"].forEach((k, i) => { $(`[data-line=${k}]`).textContent = lines[i]; });
      $("[data-line=f]").textContent = text;
    }
  };
  input.addEventListener("input", typing);
  input.addEventListener("focus", () => wipe($(".try-d", box)), { once: true });
  form.addEventListener("submit", (e) => { e.preventDefault(); set(input.value); });
  const names = { case: "Finish my case study", jobs: "Apply for two jobs", run: "Run three times" };
  $$("[data-pick]", box).forEach((b) => b.addEventListener("click", () => set(names[b.dataset.pick], b.dataset.pick)));
  goal.addEventListener("click", () => {
    if (box.dataset.state === "done") return;
    box.dataset.state = "done";
    box.pulse?.cancel();
    goal.setAttribute("aria-pressed", "true");
    goal.setAttribute("aria-label", `${text}. Done`);
    hello.textContent = "That’s one.";
    count.textContent = "1 of 1 done.";
    say("You did it. What’s next?");
    const from = agu.getBoundingClientRect();
    later(250, () => {
      place(goal);
      const to = agu.getBoundingClientRect(), dx = from.left - to.left, dy = from.top - to.top;
      const land = () => { agu.classList.remove("leaping", "left"); $("[data-keep]", box).hidden = false; };
      if (!motion) return land();
      agu.classList.add("leaping");
      agu.classList.toggle("left", dx > 40);
      const top = Math.min(0, dy) - 90;
      const steps = Array.from({ length: 21 }, (_, i) => {
        const t = i / 20;
        // up and over, landing where it belongs
        return { transform: `translate(${dx * (1 - t)}px,${dy * (1 - t) ** 2 + top * 2 * t * (1 - t)}px) rotate(${(dx > 40 ? 1 : -1) * (10 - 20 * t) * (dx > 40 ? 1 : 0.6)}deg)` };
      });
      agu.animate(steps, { duration: 620, easing: "cubic-bezier(.35,.1,.6,1)" }).finished.then(() => {
        land();
        $(".lie", agu).animate([{ transform: "scale(1.08,.84)" }, { transform: "scale(.97,1.05)" }, { transform: "none" }], { duration: 320, easing: "ease-out" });
        $$(".lie", agu).forEach((s) => { s.style.transformOrigin = "50% 70%"; });
      });
    });
  });
  agu.addEventListener("click", () => roar(agu));
  // Their goal is waiting in the app after they join.
  $("[data-keep]", box).addEventListener("click", () => {
    const home = /(^|\.)squared\.ng$/.test(location.hostname) ? "; Domain=.squared.ng; Secure" : "";
    document.cookie = `squared_goal=${encodeURIComponent(text)}; Path=/; Max-Age=604800; SameSite=Lax${home}`;
  });
}

/* Messages arrive one at a time. */
if (motion) {
  const queue = [];
  let busy = false;
  const next = () => {
    const el = queue.shift();
    if (!el) { busy = false; return; }
    busy = true;
    el.classList.add("on");
    setTimeout(next, el.getBoundingClientRect().bottom < 0 ? 0 : el.classList.contains("you") ? 420 : 340);
  };
  const all = $$(".msg");
  seen(all, (el, on, e, o) => {
    if (!on && e.boundingClientRect.top > 0) return;
    o.unobserve(el);
    queue.push(el);
    queue.sort((a, b) => all.indexOf(a) - all.indexOf(b));
    if (!busy) next();
  }, { rootMargin: "0px 0px -14% 0px" });
}

/* The Workspace: the app's room, fetched just before they reach it. */
{
  const box = $("[data-space]");
  const load = () => import("/home/room.js").then((m) => m.openRoom(box, { motion, wipe })).catch(() => {});
  seen([box], (el, on, e, o) => { if (on) { o?.unobserve(el); load(); } }, { rootMargin: "900px 0px" });
}

/* One price at a time. Changing how often you pay rolls the number over. */
{
  const box = $("[data-plan]"), price = $("[data-price]"), note = $("[data-note]"), bar = $(".switch", box), thumb = $("i", bar), tabs = $$("[data-every]"), from = $("[data-from]");
  const ways = { month: ["₦3,000", "₦1,000 less than paying weekly"], two: ["₦2,000", "₦4,000 over a month"], week: ["₦1,000", "₦4,000 over a month"], out: ["$5.99", ""] };
  let every = "month", abroad = false, shape = "";
  const show = () => {
    const [text, line] = ways[abroad ? "out" : every], digits = [...text];
    if (digits.map((c) => (/\d/.test(c) ? 0 : c)).join("") !== shape) {
      shape = digits.map((c) => (/\d/.test(c) ? 0 : c)).join("");
      price.innerHTML = `<span class="hide"></span>` + digits.map((c) => (/\d/.test(c) ? `<span class="roll" aria-hidden="true"><u>${[..."0123456789"].map((d) => `<span>${d}</span>`).join("")}</u></span>` : `<span aria-hidden="true">${c}</span>`)).join("");
      void price.offsetWidth;
    }
    $(".hide", price).textContent = text;
    const rolls = $$("u", price);
    digits.filter((c) => /\d/.test(c)).forEach((c, i) => { rolls[i].style.transform = `translateY(-${c * 10}%)`; });
    fitDigits();
    note.textContent = line || "\u00a0";
    bar.classList.toggle("one", abroad);
    from.textContent = abroad ? "Paying from Nigeria?" : "Paying from outside Nigeria?";
    tabs.forEach((t) => { t.hidden = abroad && t.dataset.every !== "month"; t.setAttribute("aria-pressed", String(t.dataset.every === every)); });
    slide();
  };
  // each number takes its own width, so a thin 1 leaves no gap
  const fitDigits = () => { const text = ways[abroad ? "out" : every][0].replace(/\D/g, ""); $$(".roll", price).forEach((r, i) => { r.style.width = `${$$("span", r)[text[i]].getBoundingClientRect().width}px`; }); };
  const slide = () => { const on = tabs.find((t) => t.dataset.every === every); thumb.style.width = `${on.offsetWidth}px`; thumb.style.transform = `translateX(${on.offsetLeft}px)`; };
  tabs.forEach((t) => t.addEventListener("click", () => { every = t.dataset.every; show(); }));
  from.addEventListener("click", () => { abroad = !abroad; every = "month"; show(); });
  if ("ResizeObserver" in window) new ResizeObserver(() => { slide(); fitDigits(); }).observe(box);
  document.fonts?.ready.then(() => { slide(); fitDigits(); });
  show();
}

/* The swirl draws in as you reach it. */
if (motion) {
  const end = $("[data-end]"), line = $("[data-draw]");
  let at = 0, running = false;
  const target = () => { const r = end.getBoundingClientRect(); return Math.max(0, Math.min(1, (innerHeight * 0.95 - r.top) / (r.height * 0.72))); };
  const step = () => {
    const to = Math.max(at, target());
    at += (to - at) * 0.12;
    if (to - at < 0.002) at = to;
    line.style.strokeDashoffset = 1.05 * (1 - at);
    running = at < to;
    if (at === 1) $("[data-swirl]").removeAttribute("mask");
    if (running) requestAnimationFrame(step);
  };
  line.style.strokeDashoffset = 1.05;
  const kick = () => { if (!running && at < 1) { running = true; requestAnimationFrame(step); } };
  addEventListener("scroll", kick, { passive: true });
  addEventListener("resize", kick);
  kick();
}

/* On a phone, Join free stays within reach between the first and last buttons. */
{
  const bar = $("[data-bar]"), near = new Set([$("[data-hero-join]"), $("[data-end] .btn"), $("footer")]);
  const visible = new Set();
  let past = false;
  seen([...near], (el, on, e) => {
    on ? visible.add(el) : visible.delete(el);
    if (el.matches("[data-hero-join]") && e) past = e.boundingClientRect.bottom < 0;
    const up = past && visible.size === 0;
    bar.classList.toggle("up", up);
    bar.inert = !up;
  });
}

/* The analytics question waits until they've had a go. */
seen([$("#how")], (el, on, e) => { if (on || !e || e.boundingClientRect.top < 0) document.body.classList.add("ask"); });
$("footer").addEventListener("click", () => document.body.classList.add("ask"));

import("/analytics.js").catch(() => {});
