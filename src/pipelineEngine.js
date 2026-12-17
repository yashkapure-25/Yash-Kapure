import { listenerGroup } from "./listeners";
export function mountPipeline() {
  const { listen, dispose } = listenerGroup();
  const steps = [
    [
      "Write and push code",
      "git push origin main",
      "GitHub received commit 7ac42ef on main.",
      "A push to GitHub triggers Jenkins. The commit ID follows this release through every stage.",
      "About my background",
      "#about",
    ],
    [
      "Build the application",
      "python -m build --wheel",
      "Application wheel built.",
      "Jenkins checks out that commit and builds a Python wheel. The tests and Docker build use the same artifact.",
      "My Jenkins experience",
      "#experience",
    ],
    [
      "Test the build",
      "python -m pytest -q",
      "Tests passed, including the health check.",
      "The tests run against the installed wheel. A failed health check stops the job before it can publish a container.",
      "My automation tools",
      "#skills",
    ],
    [
      "Build a Docker image",
      "docker build -t registry.example/app:7ac42ef .",
      "Image pushed to the registry.",
      "Docker packages the tested wheel and runtime into an image. The pipeline pushes it to the registry with the commit ID as its tag.",
      "My container experience",
      "#experience",
    ],
    [
      "Start containers on Kubernetes",
      "kubectl rollout status deployment/web",
      "New replicas are ready.",
      "Kubernetes replaces pods in stages. Readiness checks keep new pods out of service until they can respond to requests.",
      "My infrastructure skills",
      "#skills",
    ],
    [
      "Verify delivery",
      "curl -fsS https://app.example/health",
      "HTTP 200 · Release 7ac42ef delivered.",
      "A request through the AWS load balancer checks that a visitor can reach the new version. CloudWatch tracks errors and latency after rollout.",
      "Explore my AWS projects",
      "#projects",
    ],
  ];
  const find = (id) => document.getElementById(id);
  const buttons = Array.from(document.querySelectorAll(".stage"));
  const run = find("run"),
    runText = run.querySelector("span"),
    failure = find("failure");
  const output = find("output"),
    state = find("state"),
    icon = run.querySelector("path");
  const play = icon.getAttribute("d");
  let phase = "idle",
    index = 0,
    timer = null,
    broken = false,
    elapsed = 0,
    lastFrame = null,
    travel = false;
  const log = [];
  const cargo = find("cargo"),
    belt = document.querySelector(".line");
  const viewport = document.querySelector(".factory");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const rollers = belt.querySelector(".wheels");
  function fit() {
    rollers.replaceChildren();
    const count = Math.max(2, Math.floor(belt.clientWidth / 25));
    for (let n = 0; n < count; n++)
      rollers.appendChild(document.createElement("i"));
  }
  fit();
  listen(window, "resize", fit);
  const track = document.querySelector(".track");
  const colors = [
    "#bc9cff",
    "#9cb6ff",
    "#65d6ff",
    "#64eaf0",
    "#50f5ce",
    "#77ffaf",
  ];
  function place(position, follow = true) {
    const center = (position + 0.5) / 6;
    const width = belt.clientWidth;
    cargo.style.left = center * 100 + "%";
    const px = (position * width) / 6;
    belt.style.setProperty("--roll", (px % 26) + "px");
    belt.style.setProperty("--spin", px / 9 + "rad");
    if (follow && viewport.scrollWidth > viewport.clientWidth)
      viewport.scrollLeft = width * center - viewport.clientWidth / 2;
  }
  function load(kind) {
    cargo.dataset.load = kind;
    const label = cargo.querySelector("b");
    label.textContent = kind === "wheel" ? ".whl" : "BUILD";
    cargo.style.setProperty(
      "--light",
      kind === "error" ? "#ff8197" : colors[index],
    );
  }
  const firstLine = cargo.querySelector(".editor span:first-child");
  const secondLine = cargo.querySelector(".editor span:last-child");
  function progressAt(value) {
    cargo.style.setProperty("--p", String(value));
    if (index === 0) {
      const chars = Math.floor(value * 18);
      firstLine.textContent = "def app():".slice(0, chars);
      secondLine.textContent = "  run()".slice(0, Math.max(0, chars - 10));
    }
  }
  function frame(now) {
    if (phase !== "running") return;
    if (lastFrame !== null) elapsed += Math.min(80, now - lastFrame);
    lastFrame = now;
    if (travel) {
      const t = Math.min(1, elapsed / 1050);
      if (!reduce.matches) place(index + t * t * (3 - 2 * t));
      if (t >= 1) {
        index++;
        enter();
        return;
      }
    } else {
      const progress = Math.min(1, elapsed / 1500);
      if (!reduce.matches) progressAt(progress);
      if (progress === 1) {
        complete();
        return;
      }
    }
    timer = requestAnimationFrame(frame);
  }
  function restartClock() {
    elapsed = 0;
    lastFrame = null;
    timer = requestAnimationFrame(frame);
  }
  function renderLog(items) {
    output.replaceChildren();
    for (const [type, message] of items) {
      const line = document.createElement("div");
      line.className = type;
      const prefix = { cmd: "$", ok: "✓", error: "×", idle: "›", busy: "…" }[
        type
      ];
      const mark = document.createElement("span");
      mark.textContent = prefix;
      line.append(
        mark,
        document.createTextNode(
          broken ? message.replaceAll("7ac42ef", "ca3d94b") : message,
        ),
      );
      output.appendChild(line);
    }
    output.scrollTop = output.scrollHeight;
  }
  function describe(i, failed = false) {
    const [title, , , text, label, hash] = steps[i];
    buttons.forEach((btn, k) =>
      btn.setAttribute("aria-pressed", String(i === k)),
    );
    find("caption").textContent = failed ? "Health check failed" : title;
    find("note").textContent = failed
      ? "The health endpoint returned 500. The previous release stays live. Choose “Fix & rerun” to simulate a correction and retry from the first stage."
      : text;
    find("related").textContent = label;
    find("related").href = hash;
  }
  function control() {
    const playing = phase === "running";
    track.dataset.phase = phase;
    runText.textContent = {
      idle: "Run pipeline",
      running: "Pause run",
      paused: "Resume run",
      failed: "Fix & rerun",
      done: "Run again",
    }[phase];
    icon.setAttribute("d", playing ? "M6 4h4v16H6zM15 4h4v16h-4z" : play);
    failure.disabled = playing || phase === "paused";
    state.dataset.phase = phase;
    state.textContent = {
      idle: "Ready",
      running: "Running · " + steps[index][0],
      paused: "Paused",
      failed: "Failed · Test",
      done: "Delivered",
    }[phase];
    if (playing && travel)
      state.textContent =
        "Moving to " + buttons[index + 1].querySelector("strong").textContent;
    track.classList.toggle("running", playing);
  }
  function inspect(i) {
    if (phase === "running") pause();
    describe(i, phase === "failed" && i === 2);
    if (phase === "idle") {
      renderLog([
        ["cmd", steps[i][1]],
        ["idle", "Select Run pipeline to start from Code."],
      ]);
    } else {
      const records = log.filter((r) => r[2] === i);
      renderLog(
        records.length
          ? records
          : [
              ["cmd", steps[i][1]],
              [
                "idle",
                phase === "failed"
                  ? "Skipped because the test failed."
                  : "Waiting for the previous stage.",
              ],
            ],
      );
    }
  }
  function enter() {
    travel = false;
    place(index);
    progressAt(reduce.matches ? 1 : 0);
    load(
      ["code", "building", "testing", "packing", "deploying", "deployed"][
        index
      ],
    );
    track.dataset.motion = "working";
    buttons[index].dataset.state = "active";
    describe(index);
    if (index === 2) log.push(["cmd", "pip install dist/*.whl", index]);
    if (index === 4)
      log.push([
        "cmd",
        "kubectl set image deployment/web web=registry.example/app:7ac42ef",
        index,
      ]);
    log.push(["cmd", steps[index][1], index]);
    if (index === 3)
      log.push(["cmd", "docker push registry.example/app:7ac42ef", index]);
    control();
    renderLog([...log, ["busy", steps[index][0] + "…"]]);
    restartClock();
  }
  function complete() {
    if (phase !== "running") return;
    const fail = broken && index === 2;
    buttons[index].dataset.state = fail ? "error" : "success";
    log.push([
      fail ? "error" : "ok",
      fail ? "test_health failed · expected 200, got 500" : steps[index][2],
      index,
    ]);
    load(
      fail
        ? "error"
        : ["code", "wheel", "tested", "packed", "deployed", "live"][index],
    );
    if (fail || index === steps.length - 1) {
      track.dataset.motion = "stopped";
      phase = fail ? "failed" : "done";
      if (fail)
        buttons.slice(3).forEach((btn) => (btn.dataset.state = "skipped"));
      describe(index, fail);
      control();
      renderLog(log);
      return;
    }
    travel = true;
    track.dataset.motion = "moving";
    control();
    renderLog([...log, ["busy", state.textContent]]);
    restartClock();
  }
  function pause() {
    cancelAnimationFrame(timer);
    phase = "paused";
    control();
    renderLog([...log, ["idle", "Run paused."]]);
  }
  function start(automatic = false) {
    if (
      !automatic &&
      (find("inspector").getBoundingClientRect().bottom > window.innerHeight ||
        run.getBoundingClientRect().top < 80)
    ) {
      run.scrollIntoView({ block: "start" });
    }
    if (phase === "failed") failure.checked = false;
    broken = failure.checked;
    phase = "running";
    index = 0;
    load("code");
    log.length = 0;
    buttons.forEach((btn) => (btn.dataset.state = "ready"));
    enter();
  }
  listen(
    document.querySelector('.pitch a[href="#pipeline"]'),
    "click",
    (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
        return;
      if (phase === "idle" || phase === "done") start(true);
    },
  );
  listen(run, "click", () => {
    if (phase === "running") pause();
    else if (phase === "paused") {
      phase = "running";
      describe(index);
      control();
      renderLog([...log, ["busy", state.textContent]]);
      lastFrame = null;
      timer = requestAnimationFrame(frame);
    } else start();
  });
  buttons.forEach((btn, i) => listen(btn, "click", () => inspect(i)));
  listen(failure, "change", () => {
    if (failure.disabled) return;
    phase = "idle";
    broken = false;
    index = 0;
    travel = false;
    track.dataset.motion = "stopped";
    progressAt(1);
    load("code");
    place(0);
    buttons.forEach((btn) => (btn.dataset.state = "ready"));
    control();
    describe(0);
    renderLog([
      ["cmd", steps[0][1]],
      [
        "idle",
        failure.checked
          ? "Test failure enabled. Run the pipeline to see the release stop."
          : "Ready to build and deliver a release.",
      ],
    ]);
  });
  inspect(0);
  let interacted = false;
  for (const type of ["pointerdown", "keydown", "touchstart", "wheel"]) {
    listen(
      window,
      type,
      () => {
        interacted = true;
      },
      { once: true, passive: true },
    );
  }
  listen(window, "pixel-inspect", () => {
    if (phase === "running") pause();
  });
  listen(document, "visibilitychange", () => {
    if (document.hidden && phase === "running") pause();
  });
  const autoStart = setTimeout(() => {
    if (
      !interacted &&
      !reduce.matches &&
      phase === "idle" &&
      !document.hidden &&
      window.scrollY < 80
    )
      start(true);
  }, 1400);

  return () => {
    dispose();
    clearTimeout(autoStart);
    cancelAnimationFrame(timer);
  };
}
