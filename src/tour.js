import { listenerGroup } from "./listeners";
import { glossary, stages } from "./glossary";
export function mountTour() {
  const { listen, dispose } = listenerGroup();
  const $ = (s) => document.querySelector(s);
  const coach = $("#coach"),
    hint = $("#hint"),
    note = $("#floatHint"),
    copy = note.querySelector("span");
  const details = $("dialog"),
    idle = hint.textContent;
  const annotate = (selector, entries) =>
    document.querySelectorAll(selector).forEach((node, i) => {
      const line = Array.isArray(entries) ? entries[i] : entries;
      if (line) node.dataset.hint = line;
    });
  annotate(".stage", stages);
  annotate(
    ".identity,.brand,#about .bio>p:first-child",
    "Yash Kapure is an AWS Cloud and DevOps engineer based in Mumbai, India.",
  );
  annotate(
    ".toggle",
    "Open or close the navigation menu to jump between portfolio sections.",
  );
  annotate("nav a", [
    "Learn how Yash moved from full-stack development into DevOps.",
    "Explore ResilioOps and two AWS deployment projects.",
    "See Yash’s internship and virtual work experience.",
  ]);
  annotate(
    "#education h2",
    "Yash studied computer engineering and then computer science and design.",
  );
  annotate(
    ".touch,#contact h2,#contact p,.email a",
    "You can reach Yash directly about a role or project at ypkapure74@gmail.com.",
  );
  annotate("h1", "Yash is a cloud and DevOps engineer based in Mumbai, India.");
  annotate(
    ".belt-head h2,.eyeline,.pitch",
    "CI/CD automates building, checking and releasing software. This belt simulates that process.",
  );
  annotate(
    "#meet,#summon",
    "I’m Pixel. Select me to ask about Yash, his projects or this release.",
  );
  annotate(
    ".resume,[download]",
    "This is Yash’s two-page résumé with his projects, experience, skills and education.",
  );
  annotate(
    ".bar label",
    "Enable this before running the demo to see a failed test prevent a deployment.",
  );
  annotate(
    "#explainRun",
    "I’ll read the state of this run and explain what passed, what stopped and what comes next.",
  );
  annotate(
    ".bar h2,#output",
    "These simulated logs show commands and outcomes. A check means the command succeeded.",
  );
  annotate(
    ".info",
    "The selected stage’s purpose and a link to related work. Pick another station to inspect it.",
  );
  annotate(
    '.gh,.footline a[href*="github"]',
    "Browse Yash’s repositories and source code on GitHub.",
  );
  annotate(
    "#clip",
    "Copy Yash’s professional email address to your clipboard.",
  );
  annotate(
    '.footline a[href="#top"]',
    "Return to the top and replay the conveyor.",
  );
  annotate('.footline a[href*="linkedin"]', "Connect with Yash on LinkedIn.");
  annotate('.footline a[href*="medium"]', "Read Yash’s writing on Medium.");
  annotate(
    "#projects h2",
    "Start with ResilioOps or explore the two AWS case studies.",
  );
  annotate(".card", [
    "Ask Yash for a walkthrough of ResilioOps.",
    "Yash used GitHub Actions to deploy his three-tier AWS application.",
    "GitLab builds the React portfolio with Vite and deploys it to S3 using OIDC.",
  ]);

  annotate(
    "#experience h2",
    "These are Yash’s hands-on internship and virtual architecture experience.",
  );
  annotate(".history article", [
    "At Genie Us Tech, Yash automated AWS infrastructure and container releases with Jenkins.",
    "In a Forage simulation, Yash weighed hosting cost, performance and availability.",
  ]);
  annotate(
    "#skills h2",
    "These are tools Yash uses to build, deploy and monitor applications. Try any individual name.",
  );
  annotate(".skills h3", [
    "The network, servers and databases that run a cloud application.",
    "These tools make infrastructure changes and software releases repeatable.",
    "These tools control access, protect credentials and report system health.",
    "These are operating systems, languages and network protocols Yash works with.",
  ]);
  annotate(
    "#about h2,.bio>p",
    "Yash’s full-stack background helps him trace requests from the browser through to the database.",
  );
  annotate(".school", [
  "Yash is an incoming Master of Science in Computer Science student at Keele University, United Kingdom, starting in January 2027. His academic interests include cloud technologies, data management and web development.",
  "Yash completed his Bachelor of Engineering in Computer Science and Design at New Horizon Institute of Technology and Management, affiliated with the University of Mumbai. He studied software development, artificial intelligence, algorithms and user experience design.",
  "Yash completed his Diploma in Computer Engineering at Dr. Babasaheb Ambedkar Technological University. He developed his foundation in programming, computer networking, operating systems and database management.",
]);
  const cargo = {
    code: "The editor shows a change being written before it goes to GitHub.",
    building: "Jenkins is building the Python wheel from the new commit.",
    testing:
      "The tests check the code, API and health endpoint. A failure stops the release.",
    packing: "Docker stacks the application and runtime layers into an image.",
    deploying: "Kubernetes is starting containers from the Docker image.",
    wheel: "This .whl file is the Python package Jenkins just built.",
    tested:
      "The checkmark means this build passed its tests and can be packaged.",
    packed: "The Docker image is ready, tagged with the commit ID.",
    deployed:
      "Kubernetes rolled out the image. The last step checks the live endpoint.",
    live: "The doors opened because the simulated health check returned HTTP 200. The release is live.",
    error:
      "The health check returned 500. The release stopped and the previous version stays live.",
  };
  const runHints = {
    "Pause run": "Pause the release exactly where it is on the conveyor.",
    "Resume run": "Continue the release from its paused position.",
    "Fix & rerun": "Simulate a corrected commit and run every stage again.",
    "Run again":
      "Replay the full release, starting with a fresh push to GitHub.",
  };
  function explain(target) {
    const el = target?.closest?.(
      "[data-hint],.tags span,.line,#state,#run,#detail .repository,#detail h3,#detail p,#project-title",
    );
    if (!el) return null;
    let text = el.dataset.hint;
    if (el.id === "run")
      text =
        runHints[el.textContent.trim()] ||
        "Start a simulated release. The belt moves the same change through all six stages.";
    if (el.id === "state")
      text =
        "Pipeline status — " +
        el.textContent +
        ". Use Explain run for a summary.";
    if (el.classList.contains("line")) text = cargo[$("#cargo").dataset.load];
    if (el.classList.contains("repository")) text = el.textContent + ".";
    if (el.matches(".tags span"))
      text = glossary[el.textContent] || el.closest(".card")?.dataset.hint;
    if (el.closest("#detail") && !text) {
      const part = el.matches("p") ? el.previousElementSibling : el;
      const tips = {
        "Request flow":
          "The browser gets static files from S3, but the application talks to the database through the server layer.",
        "Handling variable traffic":
          "Load balancing spreads requests, while Auto Scaling adjusts how many servers handle them.",
        "Releases and operations":
          "GitHub Actions ships changes. CloudWatch helps check how the app behaves after a release.",
        "Starting with one server":
          "An Elastic IP keeps the address stable. One server still handles every request.",
        "Distributing requests":
          "The load balancer gives visitors a single address even when the servers behind it change.",
        "Adjusting capacity":
          "Adding instances handles spikes. Scaling back when traffic drops helps limit costs.",
        "Hosting the site":
          "Static files can be served directly from storage, so there is no app server to run.",
        "Serving requests":
          "A cache hit returns a nearby copy. A miss sends CloudFront back to S3 for the file.",
        "Managing access":
          "Visitors can read the site without receiving permission to change the files.",
      };
      text = tips[part?.textContent];
    }
    if (el.closest("#detail") && !text) {
      const title = $("#project-title")?.textContent;
      text = [...document.querySelectorAll(".card")].find(
        (card) => card.querySelector(".title").textContent === title,
      )?.dataset.hint;
    }
    return text ? { el, text } : null;
  }
  let x = 0,
    y = 0,
    frame = 0,
    active = null,
    last = "",
    timer,
    hide,
    expiry,
    keyboard = false;
  const avatars = [...document.querySelectorAll(".bot")];
  function gaze() {
    frame = 0;
    for (const svg of avatars) {
      const b = svg.getBoundingClientRect();
      if (!b.width || b.bottom < 0 || b.top > innerHeight) continue;
      const dx = x - b.left - b.width * 0.49,
        dy = y - b.top - b.height * 0.415;
      const dist = Math.hypot(dx, dy, b.width * 0.31);
      svg.style.setProperty("--px", ((dx / dist) * 11).toFixed(1) + "px");
      svg.style.setProperty("--py", ((dy / dist) * 7).toFixed(1) + "px");
      svg.style.setProperty(
        "--lean",
        (-5 + (dx / dist) * 5.5).toFixed(1) + "deg",
      );
    }
  }
  function follow() {
    if (!frame) frame = requestAnimationFrame(gaze);
  }
  function place() {
    const b = coach.getBoundingClientRect();
    const float =
      !!active &&
      ($("#reply").hidden === false ||
        details.open ||
        b.top < 78 ||
        b.bottom > innerHeight - 8);
    note.hidden = !float;
    if (float) {
      const parent = details.open ? details : document.body;
      if (note.parentNode !== parent) parent.append(note);
      note.classList.toggle("high", y > innerHeight * 0.66);
      follow();
    }
  }
  function clear() {
    clearTimeout(hide);
    clearTimeout(timer);
    clearTimeout(expiry);
    if (!active) return;
    active = null;
    last = "";
    note.hidden = true;
    hint.textContent = idle;
    window.dispatchEvent(new CustomEvent("pixel-hint", { detail: "" }));
  }
  function point(target, instant = false, touch = false) {
    clearTimeout(hide);
    clearTimeout(timer);
    const hit = explain(target);
    if (!hit) {
      hide = setTimeout(clear, 280);
      return;
    }
    if (hit.el === active && hit.text === last) {
      place();
      return;
    }
    const show = () => {
      if (document.activeElement === $("#query") && target.closest("#coach"))
        return;
      clearTimeout(expiry);
      active = hit.el;
      last = hit.text;
      hint.textContent = last;
      copy.textContent = last;
      place();
      window.dispatchEvent(new CustomEvent("pixel-hint", { detail: last }));
      if (touch) expiry = setTimeout(clear, 5500);
    };
    if (instant) show();
    else timer = setTimeout(show, 145);
  }
  const refresh = new MutationObserver(() => {
    if (active && active.matches(".line,#run,#state")) point(active, true);
  });
  refresh.observe($("#cargo"), {
    attributes: true,
    attributeFilter: ["data-load"],
  });
  refresh.observe($("#run"), { childList: true, subtree: true });
  refresh.observe($("#state"), { childList: true, subtree: true });
  listen(
    document,
    "pointermove",
    (e) => {
      if (e.pointerType === "touch") return;
      x = e.clientX;
      y = e.clientY;
      keyboard = false;
      follow();
      if (!note.hidden) note.classList.toggle("high", y > innerHeight * 0.66);
    },
    { passive: true },
  );
  listen(document, "pointerover", (e) => {
    if (e.pointerType === "touch") return;
    x = e.clientX;
    y = e.clientY;
    point(e.target);
  });
  listen(document, "pointerup", (e) => {
    if (e.pointerType !== "touch") return;
    x = e.clientX;
    y = e.clientY;
    follow();
    point(e.target, true, true);
  });
  listen(document, "focusin", (e) => {
    if (!e.target.matches(":focus-visible")) return;
    const b = e.target.getBoundingClientRect();
    x = b.left + b.width / 2;
    y = b.top + b.height / 2;
    keyboard = true;
    follow();
    point(e.target, true);
  });
  listen(document, "click", (e) => {
    if (e.target.closest(".glossary")) point(e.target, true, true);
  });
  listen(document, "keydown", (e) => {
    if (e.key === "Escape") clear();
  });
  listen(document, "pointerout", (e) => {
    if (e.relatedTarget !== null) return;
    clear();
    cancelAnimationFrame(frame);
    frame = 0;
    avatars.forEach((svg) =>
      ["--px", "--py", "--lean"].forEach((k) => svg.style.removeProperty(k)),
    );
  });
  listen(
    window,
    "scroll",
    () => {
      follow();
      if (active) {
        if (!keyboard && !active.matches(":hover")) clear();
        else place();
      }
    },
    { passive: true },
  );
  listen(window, "resize", () => {
    follow();
    place();
  });
  listen(window, "blur", clear);
  listen(window, "pixel-answer", clear);
  listen(details, "close", () => {
    clear();
    document.body.append(note);
  });
  const modalObserver = new MutationObserver(() => {
    if (details.open && active && !details.contains(active)) clear();
  });
  modalObserver.observe(details, {
    attributes: true,
    attributeFilter: ["open"],
  });

  return () => {
    dispose();
    refresh.disconnect();
    modalObserver.disconnect();
    clearTimeout(hide);
    clearTimeout(timer);
    clearTimeout(expiry);
    cancelAnimationFrame(frame);
  };
}
