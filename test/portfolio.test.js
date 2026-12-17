import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { JSDOM } from "jsdom";

test("production portfolio, interactive release and Pixel", async (t) => {
  const dom = new JSDOM(readFileSync("dist/index.html", "utf8"), {
    url: "https://portfolio.example/",
    pretendToBeVisual: true,
  });
  const w = dom.window;
  const doc = w.document;
  const one = (s) => doc.querySelector(s);
  const all = (s) => Array.from(doc.querySelectorAll(s));
  const wait = () => new Promise((resolve) => setTimeout(resolve, 15));
  for (const key of [
    "window",
    "document",
    "navigator",
    "HTMLElement",
    "Node",
    "Event",
    "CustomEvent",
    "MutationObserver",
    "AbortController",
    "innerHeight",
    "innerWidth",
    "localStorage",
    "getComputedStyle",
    "location",
  ])
    Object.defineProperty(globalThis, key, {
      value: w[key],
      configurable: true,
    });
  const media = new Map();
  globalThis.matchMedia = w.matchMedia = (query) => {
    if (!media.has(query))
      media.set(query, Object.assign(new w.EventTarget(), { matches: false }));
    return media.get(query);
  };
  let next = 0,
    now = 0;
  const frames = new Map();
  globalThis.requestAnimationFrame = w.requestAnimationFrame = (fn) => {
    frames.set(++next, fn);
    return next;
  };
  globalThis.cancelAnimationFrame = w.cancelAnimationFrame = (id) =>
    frames.delete(id);
  const tick = () => {
    now += 60;
    const batch = [...frames.values()];
    frames.clear();
    batch.forEach((fn) => fn(now));
  };
  const finish = () => {
    for (let i = 0; i < 400 && frames.size; i++) tick();
  };
  w.Element.prototype.scrollIntoView = () => {};
  w.HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  w.HTMLDialogElement.prototype.close = function () {
    this.open = false;
    this.dispatchEvent(new w.Event("close"));
  };
  let copied, spoken;
  w.navigator.clipboard = { writeText: async (value) => (copied = value) };
  globalThis.SpeechSynthesisUtterance = w.SpeechSynthesisUtterance = class {
    constructor(text) {
      this.text = text;
    }
  };
  w.speechSynthesis = {
    speak(line) {
      spoken = line;
    },
    cancel() {},
  };
  const originalInterval = globalThis.setInterval;
  const clocks = [];
  globalThis.setInterval = (...args) => {
    const id = originalInterval(...args);
    clocks.push(id);
    return id;
  };
  t.after(() => {
    clocks.forEach(clearInterval);
    globalThis.setInterval = originalInterval;
    w.close();
  });
  await import("../dist/" + one("script[type=module]").getAttribute("src"));
  for (let n = 0; n < 30 && !one("#run"); n++) await wait();
  await wait();
  assert.deepEqual(
    all("nav a").map((a) => a.textContent),
    ["About", "Projects", "Experience"],
  );
  assert.equal(all(".stage").length, 6);
  assert.deepEqual(
    all(".pitch a").map((a) => a.getAttribute("href")),
    ["./aws.html", "#pipeline", "./aws.html?view=health"],
  );
  assert.equal(one(".aws-map"), null);
  assert.ok(all(".glossary").length > 20);
  assert.ok(all("#weather i").length > 0);
  const reduced = media.get("(prefers-reduced-motion: reduce)");
  reduced.matches = true;
  reduced.dispatchEvent(new w.Event("change"));
  await wait();
  assert.equal(all("#weather i").length, 0);
  assert.equal(one(".dockyard").dataset.voyage, "static");
  function onDeck() {
    const y = (selector) =>
      parseFloat(one(selector).getAttribute("transform").split(" ")[1]);
    assert.ok(Math.abs(y(".contact-box") + 82 - (y(".vessel") + 214)) < 0.001);
  }
  onDeck();
  assert.equal(
    one(".contact-box a").getAttribute("href"),
    one(".email a").getAttribute("href"),
  );
  reduced.matches = false;
  reduced.dispatchEvent(new w.Event("change"));
  await wait();
  assert.ok(all("#weather i").length > 0);
  const boxPose = () => one(".contact-box").getAttribute("transform");
  for (let i = 0; i < 71; i++) tick();
  assert.ok(parseFloat(boxPose().split(" ")[1]) < 136);
  one(".voyage-control").click();
  await wait();
  const frozen = boxPose();
  tick();
  assert.equal(boxPose(), frozen);
  one(".voyage-control").click();
  await wait();
  for (let i = 0; i < 105; i++) tick();
  assert.match(boxPose(), /translate\(314 13/);
  onDeck();
  finish();
  await wait();
  onDeck();
  assert.equal(one(".dockyard").dataset.voyage, "done");
  assert.match(boxPose(), /translate\(884 /);
  assert.match(one(".vessel").getAttribute("transform"), /translate\(570 /);
  one(".voyage-control").click();
  await wait();
  assert.match(boxPose(), /translate\(12 136/);
  for (const link of all('a[href^="#"],use'))
    assert.ok(one(link.getAttribute("href")), link.outerHTML);
  for (const asset of all("img,link[rel=stylesheet],a[download]")) {
    const path = asset.getAttribute("src") || asset.getAttribute("href");
    if (!path.startsWith("https:")) assert.ok(existsSync("dist/" + path), path);
  }
  one(".toggle").click();
  await wait();
  assert.ok(one("nav.open"));
  doc.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape" }));
  await wait();
  assert.ok(!one("nav.open"));
  one("#palette").click();
  await wait();
  assert.equal(localStorage.getItem("yash-palette"), "night");
  assert.equal(doc.documentElement.dataset.theme, "night");
  assert.deepEqual(
    all(".card time").map((el) => el.textContent),
    ["Dec 2026", "Oct 2025", "Nov 2026"],
  );
  for (const card of all(".card")) {
    card.click();
    await wait();
    assert.ok(one("dialog").open);
    assert.equal(
      one("#project-title").textContent,
      card.querySelector(".title").textContent,
    );
    assert.ok(one("dialog a.repository"));
    one(".close").click();
    await wait();
    assert.ok(!one("dialog").open);
  }
  const bot = one("#meet .bot");
  bot.getBoundingClientRect = () => ({
    top: 0,
    left: 0,
    bottom: 100,
    width: 100,
    height: 100,
  });
  doc.dispatchEvent(
    new w.MouseEvent("pointermove", {
      clientX: 400,
      clientY: 80,
      bubbles: true,
    }),
  );
  tick();
  assert.ok(parseFloat(bot.style.getPropertyValue("--px")) > 0);
  doc.dispatchEvent(
    new w.MouseEvent("pointermove", { clientX: 0, clientY: 80, bubbles: true }),
  );
  tick();
  assert.ok(parseFloat(bot.style.getPropertyValue("--px")) < 0);
  one(".glossary").click();
  assert.equal(one("#hint").textContent, one(".glossary").dataset.hint);
  assert.equal(one(".resume").href, one("a[download]").href);
  one("#clip").click();
  await wait();
  assert.equal(copied, "ypkapure74@gmail.com");
  one("#hear").click();
  assert.equal(spoken.lang, "en-IN");
  assert.equal(spoken.pitch, undefined);
  one("#hear").click();
  function ask(question) {
    one("#query").value = question;
    one("#ask").dispatchEvent(
      new w.Event("submit", { bubbles: true, cancelable: true }),
    );
    return one("#reply-text").textContent;
  }
  assert.match(ask("When was ResilioOps built?"), /December 2026/);
  assert.match(ask("Where did Yash study?"), /New Horizon/);
  one("#reset-answer").click();
  assert.ok(one("#reply").hidden);
  one("#run").click();
  tick();
  tick();
  one("#run").click();
  assert.equal(one("#state").dataset.phase, "paused");
  one("#run").click();
  const seen = new Set();
  for (let i = 0; i < 400; i++) {
    tick();
    seen.add(one("#cargo").dataset.load);
    if (seen.has("live")) break;
  }
  assert.deepEqual(
    [...seen],
    [
      "code",
      "building",
      "wheel",
      "testing",
      "tested",
      "packing",
      "packed",
      "deploying",
      "deployed",
      "live",
    ],
  );
  assert.match(ask("Explain this run"), /six stages passed/);
  one("#failure").click();
  one("#run").click();
  finish();
  assert.equal(one("#cargo").dataset.load, "error");
  assert.equal(all(".stage[data-state=skipped]").length, 3);
  assert.match(ask("Explain this run"), /500/);
  one("#run").click();
  finish();
  assert.equal(one("#cargo").dataset.load, "live");
});
