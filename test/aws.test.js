import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";

test("AWS build and health links open the same interactive diagram", async (t) => {
  const page = readFileSync("dist/aws.html", "utf8");
  const dom = new JSDOM(page, {
    url: "https://portfolio.example/aws.html",
    pretendToBeVisual: true,
  });
  const w = dom.window;
  const doc = w.document;
  const one = (s) => doc.querySelector(s);
  const pause = () => new Promise((resolve) => setTimeout(resolve, 30));
  for (const key of [
    "window",
    "document",
    "navigator",
    "Event",
    "location",
    "localStorage",
    "HTMLElement",
    "Node",
  ])
    Object.defineProperty(globalThis, key, {
      value: w[key],
      configurable: true,
    });
  globalThis.matchMedia = () => new w.EventTarget();
  const entry = "../dist/" + one("script[type=module]").getAttribute("src");
  const click = async (label) => {
    const button = [...doc.querySelectorAll("button")].find(
      (b) => b.textContent === label,
    );
    assert.ok(button, label);
    button.click();
    await pause();
  };
  t.after(() => w.close());
  await import(entry);
  await pause();
  assert.equal(doc.querySelectorAll(".service").length, 5);
  assert.equal(doc.querySelectorAll(".builder-person").length, 5);
  assert.equal(doc.querySelectorAll(".floor-up").length, 1);
  assert.equal(one(".roof-sign"), null);
  assert.equal(doc.querySelectorAll(".built").length, 2);
  assert.equal(one(".lab-response"), null);
  await click("Pause");
  await click("Resume");
  one(".service").dispatchEvent(new w.MouseEvent("click", { bubbles: true }));
  await pause();
  assert.equal(one("h2").textContent, "Browser");
  await click("Continue");
  for (let i = 0; i < 4; i++) await click("Next step");
  assert.equal(doc.querySelectorAll(".built").length, 5);
  assert.equal(doc.querySelectorAll(".floor-up").length, 4);
  assert.equal(one(".roof-sign text").textContent, "GET /health");
  assert.equal(one("code").textContent, "GET /health");
  await click("Show result");
  assert.equal(one(".lab-response strong").textContent, "200 OK");
  assert.equal(one(".roof-sign text").textContent, "200 OK");
  await click("Simulate failure");
  await click("Show result");
  assert.match(one(".lab-response strong").textContent, /503/);
  assert.equal(one(".roof-sign text").textContent, "503");
  await click("Restore & recheck");
  await click("Show result");
  assert.equal(one(".lab-response strong").textContent, "200 OK");
  assert.equal(one(".roof-sign text").textContent, "200 OK");
  doc
    .getElementById("root")
    .replaceWith(Object.assign(doc.createElement("div"), { id: "root" }));
  dom.reconfigure({ url: "https://portfolio.example/aws.html?view=health" });
  await import(entry + "?health");
  await pause();
  assert.equal(one("h1").textContent, "Application health");
  assert.equal(one("code").textContent, "GET /health");
  await new Promise((resolve) => setTimeout(resolve, 2250));
  assert.equal(one(".lab-response strong").textContent, "200 OK");
  assert.equal(one(".roof-sign text").textContent, "200 OK");
  await click("Replay build");
  assert.equal(one(".lab-response"), null);
  await click("Pause");
});
