import { listenerGroup } from "./listeners";

export function mountGuide() {
  const { listen, dispose } = listenerGroup();

  const $ = (id) => document.getElementById(id);

  const coach = $("coach"),
    form = $("ask"),
    input = form.querySelector("input");

  const reply = $("reply"),
    answerText = $("reply-text"),
    source = $("source"),
    reset = $("reset-answer");

  const hear = $("hear"),
    enable = $("enable"),
    mode = $("model");

  // ==========================================
  // PIXEL KNOWLEDGE BASE
  // ==========================================

  const facts = [
    [
      "bio introduction introduce background profile overview engineer role whois yashkapure summary yourself",
      "Yash Pramod Kapure is an AWS Cloud & DevOps engineer in Mumbai. He started in full-stack development and now focuses on infrastructure as code, CI/CD and reliable deployments.",
      "#about",
      "About Yash",
    ],
    [
      "location city based live mumbai india hometown located",
      "Yash is based in Mumbai, Maharashtra, India.",
      "#about",
      "About Yash",
    ],
    [
  "education new horizon institute study studied graduate graduation degree university college school diploma qualification academics engineering training masters master msc keele uk postgraduate bachelor",
  "Yash is an incoming Master of Science in Computer Science student at Keele University, United Kingdom, starting in January 2027. He completed his Bachelor of Engineering in Computer Science and Design at New Horizon Institute of Technology and Management, University of Mumbai, and holds a Diploma in Computer Engineering from Dr. Babasaheb Ambedkar Technological University.",
  "#education",
  "Explore education",
],
    [
      "experience work professional internship intern job employer company genie bengaluru worked career",
      "At Genie Us Tech, Yash worked on AWS infrastructure with Terraform and CloudFormation. He automated tests and container deployments with Jenkins, Docker and Kubernetes, and monitored applications in CloudWatch.",
      "#experience",
      "Experience",
    ],
    [
      "forage simulation beanstalk virtual apac",
      "In the AWS APAC job simulation on Forage, Yash designed an Elastic Beanstalk hosting plan and explained the trade-offs between latency, availability and cost.",
      "#experience",
      "Experience",
    ],
    [
      "project projects portfolio examples best showcase work built highlight applications",
      "Yash’s three featured projects are ResilioOps, a three-tier AWS application deployed with GitHub Actions and a GitLab CI/CD pipeline for a React portfolio.",
      "#projects",
      "Explore the projects",
    ],
    [
      "three tier 3tier architecture backend application rds mysql nginx frontend database actions tiers",
      "For the three-tier app, Yash put the frontend on S3, routed requests to private EC2 servers running NGINX and used RDS for MySQL. GitHub Actions automated releases.",
      "https://github.com/yashkapure-25/aws-3-tier-web-architecture",
      "Three-tier project on GitHub",
    ],
    [
      "scale scaling autoscaling autoscale elastic ec2 high elb balancing balancer traffic",
      "Yash paired EC2 Auto Scaling with Elastic Load Balancing. Auto Scaling adjusts the number of instances, and the load balancer sends requests to healthy ones.",
      "#projects",
      "AWS architecture",
    ],
    [
      "website static hosting distribution s3 cloudfront cdn caching cache",
      "Yash used GitLab CI/CD to build a React portfolio with Vite. The AWS CLI uploads files to S3 using an IAM role and OIDC. CloudFront delivers the site.",
      "https://gitlab.com/yashkapure-25/portfolio-gitlab-cicd",
      "GitLab repository",
    ],
    [
      "skills skill cloud aws tools stack technologies tech expertise strengths know devops specialize services",
      "Yash’s stack includes AWS, Terraform, CloudFormation, Jenkins, GitHub Actions, Docker and Kubernetes. He also works with Linux, Python and Bash.",
      "#skills",
      "Technical skills",
    ],
    [
      "code programming language languages python bash script scripting django fullstack full stack",
      "Yash uses Python and Bash for scripting. He also trained in full-stack development and deployed Django applications on AWS.",
      "#skills",
      "Skills",
    ],
    [
      "certificates certification certifications badges certified credly practitioner credential",
      "Yash’s training covers AWS Cloud Practitioner, Cloud Essentials and Well-Architected concepts. See his Credly profile for issued badges.",
      "https://www.credly.com/users/yash-kapure",
      "View badges",
    ],
    [
      "terraform cloudformation iac provision infrastructure provisioning repeatable",
      "Yash uses Terraform and CloudFormation to define AWS resources in version-controlled files. At Genie Us Tech, he provisioned EC2, VPC and S3 resources this way.",
      "#experience",
      "Infrastructure experience",
    ],
    [
      "iam security secrets permissions secure privilege",
      "Yash has written least-privilege IAM policies and used Secrets Manager for credentials in his three-tier AWS project.",
      "#skills",
      "Security skills",
    ],
    [
      "monitor monitoring cloudwatch alerts observability logs latency cost",
      "Yash used Amazon CloudWatch to investigate application health, monitor infrastructure and review resource costs at Genie Us Tech.",
      "#experience",
      "Experience",
    ],
    [
      "docker image containers container packaging package registry artifact",
      "Docker packages an application with its runtime. In this demo the pipeline builds an image from the tested Python wheel and pushes it to a registry with the commit ID as its tag.",
      "#pipeline",
      "Pipeline demo",
    ],
    [
      "deploy deployment kubernetes k8s rollout deployments pod pods orchestration",
      "Kubernetes rolls out a new image by replacing pods in stages. Readiness checks help prevent requests from reaching a pod before it can serve them. Yash worked with Kubernetes and Docker at Genie Us Tech.",
      "#pipeline",
      "Pipeline demo",
    ],
    [
      "build jenkins wheel whl",
      "Jenkins is the automation server in this demo. After the GitHub push it builds a .whl file, a Python package that can be installed and tested before the Docker image is built.",
      "#pipeline",
      "Pipeline demo",
    ],
    [
      "test tests failure failed fail fails break fix broken error pytest blocked 500 health retry",
      "The test stage checks the built package. Turn on “Simulate test failure” and run the belt to see a 500 response stop the release before packaging. “Fix & rerun” simulates a corrected commit.",
      "#pipeline",
      "Try the failure scenario",
    ],
    [
      "pipeline cicd ci cd belt conveyor demo process flow workflow continuous automation release stages delivery",
      "CI builds and tests each change. CD gets that tested change to users. Here a GitHub push starts Jenkins, pytest checks the build, Docker packages it, Kubernetes rolls it out and AWS serves the result. The belt is a simulation.",
      "#pipeline",
      "Run the demo",
    ],
    [
      "resume cv download pdf",
      "Here’s Yash’s two-page résumé with his projects, experience, education and tools.",
      "Yash-Kapure-Resume.pdf",
      "Open résumé",
    ],
    [
      "github repository repositories repo source git",
      "Yash’s GitHub handle is yashkapure-25. His three-tier AWS project is a good starting point.",
      "https://github.com/yashkapure-25",
      "GitHub profile",
    ],
    [
      "linkedin linkedinprofile",
      "You can connect with Yash on LinkedIn.",
      "https://www.linkedin.com/in/yash-kapure-aws-devops-developer?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
      "LinkedIn profile",
    ],
    [
      "medium blog articles writing",
      "Yash shares his writing on Medium.",
      "https://medium.com/@ypkapure74",
      "Read on Medium",
    ],
    [
      "contact email mail reach connect message interview recruiter schedule",
      "You can reach Yash at ypkapure74@gmail.com. Include the role or project you’d like to discuss.",
      "mailto:ypkapure74@gmail.com",
      "Email Yash",
    ],
    [
      "available availability salary compensation notice hire hiring offer open relocate remote freelance opportunities interested",
      "I can explain Yash’s work, but I can’t confirm current availability, compensation or notice period. Please ask him directly at ypkapure74@gmail.com.",
      "#contact",
      "Get in touch",
    ],
    [
      "fit candidate whyhire value choose",
      "Yash brings application development experience to cloud engineering. He has built Jenkins pipelines for containers, provisioned AWS environments as code and automated releases for a three-tier web application.",
      "#experience",
      "Experience",
    ],
  ];

  // ==========================================
  // TEXT NORMALIZATION
  // ==========================================

  const clean = (s) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/ci[ /-]+cd/g, "cicd")
      .replace(/3[ -]?tier/g, "three tier")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();

  const docs = facts.map(
    ([keys]) => new Set(keys.split(" "))
  );

  // ==========================================
  // CI/CD PIPELINE STATUS
  // ==========================================

  function report() {
    const track = document.querySelector(".track");

    const stages = Array.from(
      document.querySelectorAll(".stage")
    );

    const passed = stages.filter(
      (s) => s.dataset.state === "success"
    ).length;

    const next = [
      "push the commit to GitHub",
      "build a Python wheel with Jenkins",
      "test the installed wheel with pytest",
      "package the tested wheel into a Docker image",
      "roll out the new image on Kubernetes",
      "check the application through the AWS load balancer",
    ];

    if (track.dataset.phase === "failed")
      return "Code and Build passed. Test got HTTP 500 instead of 200 from the health check. Package, Deploy and Delivery were skipped, so the previous version stays live. Choose “Fix & rerun” to simulate a corrected commit.";

    if (track.dataset.phase === "done")
      return "All six stages passed. Jenkins built the app, pytest checked it, Docker packaged it and Kubernetes rolled it out. The simulated AWS endpoint returned HTTP 200, so visitors can reach this release.";

    if (
      !passed &&
      track.dataset.phase !== "paused" &&
      track.dataset.phase !== "running"
    )
      return "No release has started yet. Choose “Run pipeline” to follow a change from GitHub to AWS. Turn on “Simulate test failure” first if you want to see what blocks a release.";

    const prefix = passed
      ? stages
          .slice(0, passed)
          .map((s) => s.querySelector("strong").textContent)
          .join(", ") + " passed. "
      : "No stages have finished yet. ";

    const moving = track.dataset.motion === "moving";

    return (
      prefix +
      (moving
        ? "The belt is between stations. Next, it will "
        : "The current job will ") +
      next[passed] +
      ". " +
      (passed < 5
        ? "After that, the pipeline will " +
          next[passed + 1] +
          ". "
        : "A successful check completes delivery. ") +
      (track.dataset.phase === "paused"
        ? "Choose “Resume run” to continue."
        : "")
    );
  }

  // ==========================================
  // QUESTION MATCHING
  // ==========================================

  function lookup(question) {
    const q = clean(question);

    if (
      /\b(when|dates?|which month|which year)\b/.test(q) &&
      /resilio|gitlab|tier|projects?/.test(q)
    )
      return [
        "ResilioOps — December 2026. GitLab CI/CD Pipeline — November 2026. AWS 3-Tier Web Architecture — October 2025.",
        "#projects",
        "Featured projects",
      ];

    if (/resilio *ops/.test(q))
      return [
        "ResilioOps is Yash’s featured project. Contact him for a walkthrough.",
        "#contact",
        "Contact Yash",
      ];

    if (/gitlab|oidc|vite/.test(q))
      return facts[8].slice(1);

    if (
      /\b(explain (this |the |my )?run|run summary|what happened|why did it stop|what passed|what happens next|what s next|pipeline status|diagnose|what failed)\b/.test(
        q
      )
    )
      return [
        report(),
        "#inspector",
        "Back to the console",
      ];

    if (/\b(helm|steering wheel|ship wheel)\b/.test(q))
      return [
        "The seven-spoke ship’s wheel marks Kubernetes here. It manages how new containers replace older ones and when they can receive traffic.",
        "#pipeline",
        "View the conveyor",
      ];

    if (/\b(dolphin|whale)\b/.test(q))
      return [
        "The dolphin is a custom mascot for this demo. Its cargo represents the Docker image that carries the app and its dependencies to deployment.",
        "#pipeline",
        "View the conveyor",
      ];

    if (
      /\b(ai|artificial intelligence|how do you work)\b/.test(q) &&
      !generate
    )
      return [
        "I use the portfolio and the current conveyor state for quick answers. Where supported, you can load a language model on this device for open-ended questions.",
      ];

    if (
      /\b(this stage|this step|current stage|right now|what s happening|happening now|this station|this part)\b/.test(
        q
      )
    ) {
      return [
        $("caption").textContent +
          ". " +
          $("note").textContent,
        "#inspector",
        "View console",
      ];
    }

    if (
      /^(hi|hey|hello|howdy|namaste|hi pixel|hello pixel|hey pixel|how are you|what can you do|who are you)$/.test(
        q
      )
    )
      return [
        "I’m Pixel, Yash’s virtual guide. Ask about his projects, skills or the conveyor. I can also read my replies aloud if you use the speaker control.",
      ];

    if (/^(thanks|thank you|cool|great|ok|okay)$/.test(q))
      return ["You’re welcome!"];

    if (/\bhigh availability\b/.test(q))
      return facts[7].slice(1);

    if (
      /\b(how many years|how long|salary|notice period|when can|join date)\b/.test(
        q
      )
    )
      return [
        "I don’t have a confirmed figure for that. Yash can answer directly at ypkapure74@gmail.com.",
        "#contact",
        "Contact Yash",
      ];

    if (/\b(github actions)\b/.test(q))
      return facts[6].slice(1);

    if (
      /\b(phone number|private email|address at home|personal number)\b/.test(q)
    )
      return facts[24].slice(1);

    if (/why (should )?(we |i )?(hire|choose)|good fit/.test(q))
      return facts.at(-1).slice(1);

    if (
      /\bwho is yash\b|^(yash|yash kapure|tell me about (yash|him|yourself)|what does (he|yash) do)$/.test(q)
    )
      return facts[0].slice(1);

    if (/where (is|does) (he|yash) (from|based|live|located)/.test(q))
      return facts[1].slice(1);

    if (/where (did|does|has) (he|yash) (work|intern)/.test(q))
      return facts[3].slice(1);

    if (/what (is|does) aws( stand for)?$/.test(q))
      return [
        "AWS stands for Amazon Web Services. It provides cloud services for computing, networking, databases and storage. Yash uses services such as EC2, S3 and RDS.",
        "#skills",
        "Cloud skills",
      ];

    if (/what is devops$/.test(q))
      return [
        "DevOps brings software development and operations together. Teams automate builds, testing and deployment, then use monitoring to learn how releases perform.",
        "#pipeline",
        "Explore the demo",
      ];

    if (
      /(what|which|show|tell|name).*projects/.test(q) &&
      !/(tier|scal|s3|cloudfront|ec2|rds)/.test(q)
    )
      return facts[5].slice(1);

    if (
      /^(tell me more|more|how|explain that|and then|what else)$/.test(q) &&
      history.length
    ) {
      const past = history.at(-1).content;

      const idx = facts.findIndex(
        (f) => f[1] === past
      );

      if (idx >= 0)
        return facts[
          {
            0: 3,
            3: 12,
            5: 6,
            6: 7,
            7: 8,
            9: 12,
            12: 3,
            19: 17,
          }[idx] ?? 5
        ].slice(1);
    }

    const terms = new Set(q.split(" "));

    const ranked = docs
      .map((d, i) => {
        let score = 0;

        for (const t of terms) {
          if (d.has(t)) {
            score +=
              1 +
              Math.log(
                docs.length /
                  docs.filter((k) => k.has(t)).length
              );
          }
        }

        return { i, score };
      })
      .sort((a, b) => b.score - a.score);

    if (!ranked[0].score) return null;

    return facts[ranked[0].i].slice(1);
  }

  // ==========================================
  // PIXEL STATE
  // ==========================================

  const history = [];

  let speaking = false,
    busy = false,
    latest = "",
    native = false,
    generate = null;

  const speech = window.speechSynthesis;

  let hintTimer,
    waveTimer,
    request = 0;

  const available = !!(
    speech && window.SpeechSynthesisUtterance
  );

  // ==========================================
  // PIXEL VOICE
  // ==========================================

  function quiet() {
    clearTimeout(hintTimer);

    if (available && speaking) speech.cancel();

    document.body.classList.remove("speaking");
  }

  function speak(text) {
    if (!speaking || !available || !text) return;

    quiet();

    const line = new SpeechSynthesisUtterance(text);

    line.lang = "en-IN";

    line.onstart = () =>
      document.body.classList.add("speaking");

    line.onend = line.onerror = () =>
      document.body.classList.remove("speaking");

    speech.speak(line);
  }

  hear.hidden = !available;

  listen(window, "pixel-hint", (event) => {
    clearTimeout(hintTimer);

    if (!speaking || !available) return;

    if (event.detail) {
      hintTimer = setTimeout(
        () => speak(event.detail),
        500
      );
    } else if (reply.hidden) {
      quiet();
    }
  });

  hear.onclick = () => {
    quiet();

    speaking = !speaking;

    hear.setAttribute(
      "aria-pressed",
      String(speaking)
    );

    hear.title = speaking
      ? "Turn voice off"
      : "Read explanations aloud";

    hear.querySelector("span").textContent = speaking
      ? "Voice on"
      : "Voice off";

    if (speaking) {
      speak(latest || $("hint").textContent);
    }
  };

  // ==========================================
  // PIXEL ANIMATIONS
  // ==========================================

  function wave() {
    clearTimeout(waveTimer);

    document.body.classList.add("pixel-reply");

    waveTimer = setTimeout(
      () => document.body.classList.remove("pixel-reply"),
      1400
    );
  }

  function reveal() {
    const rect = coach.getBoundingClientRect();

    if (
      rect.top < 82 ||
      rect.bottom > window.innerHeight - 12
    ) {
      coach.scrollIntoView({
        block: "center",
      });
    }
  }

  function focusPixel() {
    window.dispatchEvent(new Event("pixel-answer"));

    input.focus({
      preventScroll: true,
    });

    reveal();
    wave();
  }

  // ==========================================
  // DISPLAY PIXEL ANSWERS
  // ==========================================

  function show(text, href, label, waiting = false) {
    window.dispatchEvent(new Event("pixel-answer"));

    coach.classList.toggle("has-reply", true);

    $("hint").hidden = true;

    reply.hidden = false;
    reset.hidden = false;

    answerText.textContent = text;
    answerText.scrollTop = 0;

    source.hidden = !href;

    source.textContent = href ? label : "";

    if (href) {
      source.href = href;

      source.target =
        href.startsWith("#") ||
        href.startsWith("mailto:")
          ? "_self"
          : "_blank";

      source.rel = "noopener";
    }

    if (waiting) return;

    input.placeholder = "Ask a follow-up…";

    latest = text;

    wave();
    speak(text);
  }

  function setBusy(value) {
    busy = value;

    document.body.classList.toggle(
      "pixel-thinking",
      value
    );

    coach.setAttribute("aria-busy", String(value));

    form.querySelector("button").disabled = value;

    $("explainRun").disabled = value;
  }

  function clearAnswer() {
    request++;

    setBusy(false);

    quiet();

    history.length = 0;
    latest = "";

    answerText.textContent = "";

    source.hidden = true;
    reply.hidden = true;
    reset.hidden = true;

    $("hint").hidden = false;

    coach.classList.toggle("has-reply", false);

    input.value = "";
    input.placeholder = "Ask Pixel…";

    input.focus({
      preventScroll: true,
    });
  }

  reset.onclick = clearAnswer;

  listen(coach, "keydown", (e) => {
    if (e.key === "Escape") {
      e.preventDefault();

      clearAnswer();

      input.blur();
    }
  });

  $("meet").onclick =
    $("summon").onclick =
    focusPixel;

  $("explainRun").onclick = () =>
    ask("Explain this run");

  const shortcut = () => {
    $("summon").hidden =
      coach.getBoundingClientRect().bottom > 80;
  };

  listen(window, "scroll", shortcut, {
    passive: true,
  });

  listen(window, "resize", shortcut);

  shortcut();

  $("meet").onpointerenter = () =>
    document.body.classList.add("waving");

  $("meet").onpointerleave = () =>
    document.body.classList.remove("waving");

  // ==========================================
  // OPTIONAL ON-DEVICE AI
  // ==========================================

  const instruction =
    "You are Pixel, a portfolio assistant. Answer briefly in plain English. Answer general questions normally. Use only the facts below for personal statements about Yash. Do not invent details or claim to be him. If a detail is missing say so. The pipeline is a demo.\n" +
    facts
      .slice(0, 21)
      .map((f) => f[1])
      .join("\n");

  const LM = window.LanguageModel;

  const opts = {
    expectedInputs: [
      {
        type: "text",
        languages: ["en"],
      },
    ],
    expectedOutputs: [
      {
        type: "text",
        languages: ["en"],
      },
    ],
  };

  const modelReady = () => {
    enable.hidden = true;

    mode.textContent =
      "On-device AI · Verify important details";
  };

  const useNative = () => {
    generate = async (messages) => {
      const session = await LM.create({
        ...opts,
        initialPrompts: [
          {
            role: "system",
            content: instruction,
          },
        ],
      });

      try {
        return await session.prompt(messages);
      } finally {
        session.destroy();
      }
    };

    modelReady();
  };

  let useCPU = false;

  function offerCPU() {
    useCPU = true;

    enable.hidden = false;
    enable.disabled = false;

    enable.textContent =
      "Load CPU model (~525 MB)";
  }

  let modelWorker, webEngine;

  async function cpuEngine() {
    const worker = (modelWorker = new Worker(
      "local-model.js",
      {
        type: "module",
      }
    ));

    const call = (data) =>
      new Promise((resolve, reject) => {
        const timer = setTimeout(
          () => {
            worker.terminate();

            reject(new Error("timeout"));
          },
          data.init ? 300000 : 90000
        );

        worker.onerror = () => {
          clearTimeout(timer);

          reject(new Error("model unavailable"));
        };

        worker.onmessage = (event) => {
          const response = event.data;

          if (response.progress != null) {
            mode.textContent =
              "Loading AI · " +
              response.progress +
              "%";

            return;
          }

          clearTimeout(timer);

          if (response.error) {
            reject(new Error("model unavailable"));
          } else {
            resolve(response.text);
          }
        };

        worker.postMessage(data);
      });

    try {
      await call({
        init: true,
      });
    } catch (e) {
      worker.terminate();

      throw e;
    }

    generate = (messages) =>
      call({
        messages: [
          {
            role: "system",
            content: instruction,
          },
          ...messages,
        ],
      });

    modelReady();
  }

  async function detect() {
    try {
      if (LM) {
        const status = await LM.availability(opts);

        if (status === "available") {
          useNative();
          return;
        }

        native =
          status === "downloadable" ||
          status === "downloading";
      }
    } catch {
      // Continue with supported alternatives.
    }

    if (native || navigator.gpu) {
      enable.hidden = false;

      enable.textContent = native
        ? "Enable browser AI"
        : "Load local AI (~400 MB)";
    } else if (
      window.Worker &&
      window.WebAssembly
    ) {
      offerCPU();
    }
  }

  // ==========================================
  // FIX: PREVENT MISSING AI CONTROLS
  // FROM CRASHING THE ENTIRE WEBSITE
  // ==========================================

  if (enable && mode) {
    detect();

    enable.onclick = async () => {
      enable.disabled = true;

      coach.classList.toggle("loading", true);

      mode.textContent = "Loading local model…";

      try {
        if (useCPU) {
          await cpuEngine();
        } else if (native) {
          const session = await LM.create(opts);

          session.destroy();

          useNative();
        } else {
          const web = await import(
            "https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.89/+esm"
          );

          const engine = (
            webEngine = await web.CreateMLCEngine(
              "Qwen2.5-0.5B-Instruct-q4f32_1-MLC",
              {
                initProgressCallback: (report) => {
                  mode.textContent =
                    "Loading AI · " +
                    Math.round(report.progress * 100) +
                    "%";
                },
              }
            )
          );

          generate = async (messages) => {
            const response =
              await engine.chat.completions.create({
                messages: [
                  {
                    role: "system",
                    content: instruction,
                  },
                  ...messages,
                ],
                max_tokens: 210,
                temperature: 0.25,
              });

            return response.choices[0].message.content;
          };

          modelReady();
        }
      } catch {
        mode.textContent =
          "AI unavailable · Portfolio answers active";

        enable.disabled = false;

        if (
          !useCPU &&
          window.Worker &&
          window.WebAssembly
        ) {
          offerCPU();
        }
      } finally {
        coach.classList.toggle("loading", false);
      }
    };
  }

  // ==========================================
  // PROCESS USER QUESTIONS
  // ==========================================

  async function ask(question) {
    const q = question.trim();

    if (!q || busy) return;

    const ticket = ++request;

    quiet();

    setBusy(true);

    if (
      /\b(run|current stage|this stage|this step|right now|what happens next|what s happening|pipeline status)\b/.test(
        clean(q)
      )
    ) {
      window.dispatchEvent(
        new Event("pixel-inspect")
      );
    }

    const result = lookup(q);

    let text = result?.[0];

    const analysis =
      clean(q) === "explain this run";

    const immediate = analysis && generate;

    if (immediate) {
      show(text, result[1], result[2]);

      reveal();
    }

    if (
      generate &&
      (
        analysis ||
        !result ||
        (
          !/\b(this stage|current stage|this step|yash|he|his|him)\b/.test(
            clean(q)
          ) &&
          q.split(/\s+/).length > 4
        )
      )
    ) {
      if (!immediate) {
        show(
          "Let me check…",
          null,
          null,
          true
        );

        reveal();
      }

      try {
        const prompt = analysis
          ? "Add one short engineering insight about why this gate matters, grounded in this simulated release. Do not repeat the status or speculate about missing results. " +
            text
          : "Current demo selection: " +
            $("caption").textContent +
            ". " +
            $("note").textContent +
            "\n" +
            (
              text
                ? "Relevant portfolio fact: " +
                  text +
                  "\n"
                : ""
            ) +
            "Question: " +
            q;

        let timeout;

        const limit = new Promise(
          (resolve, reject) => {
            timeout = setTimeout(
              () => reject(new Error("timeout")),
              93000
            );
          }
        );

        const answer = await Promise.race([
          generate([
            ...history.slice(-4),
            {
              role: "user",
              content: prompt,
            },
          ]),
          limit,
        ]).finally(() => clearTimeout(timeout));

        if (answer?.trim()) {
          text = analysis
            ? text +
              "\n\nOn-device AI · " +
              answer.trim().slice(0, 600)
            : answer.trim().slice(0, 1800);
        }
      } catch {
        if (ticket === request) {
          mode.textContent =
            "Portfolio answers · AI reply unavailable";
        }
      }

      if (ticket !== request) return;
    }

    // Safe fallback when optional AI is unavailable.

    if (!text) {
      text =
        "I couldn’t find that in Yash’s portfolio. " +
        (
          !generate &&
          enable &&
          mode &&
          !enable.hidden
            ? "Enable on-device AI below for broader questions, or ask about his AWS work."
            : "Try a question about his work, or contact Yash directly."
        );
    }

    history.push(
      {
        role: "user",
        content: q,
      },
      {
        role: "assistant",
        content: text,
      }
    );

    if (!immediate || text !== result[0]) {
      show(
        text,
        result?.[1],
        result?.[2]
      );
    }

    setBusy(false);

    if (
      document.activeElement === input ||
      document.activeElement === $("explainRun") ||
      !generate
    ) {
      reveal();
    }
  }

  // ==========================================
  // HANDLE QUESTION SUBMISSION
  // ==========================================

  form.onsubmit = (e) => {
    e.preventDefault();

    if (!input.value.trim() || busy) return;

    const q = input.value;

    input.value = "";

    input.focus({
      preventScroll: true,
    });

    ask(q);
  };

  // ==========================================
  // CLEANUP EVENT LISTENERS
  // ==========================================

  return () => {
    dispose();

    request++;

    quiet();

    clearTimeout(waveTimer);

    modelWorker?.terminate();

    webEngine?.unload?.();

    document.body.classList.remove(
      "waving",
      "pixel-thinking",
      "pixel-reply"
    );

    form.onsubmit = null;
    hear.onclick = null;
    reset.onclick = null;

    // Safe cleanup if the AI button is missing.

    if (enable) {
      enable.onclick = null;
    }

    for (const id of [
      "meet",
      "summon",
      "explainRun",
    ]) {
      const node = $(id);

      if (node) {
        node.onclick = null;
        node.onpointerenter = null;
        node.onpointerleave = null;
      }
    }
  };
}
