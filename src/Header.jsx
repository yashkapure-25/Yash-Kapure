import { useState, useRef, useEffect, useLayoutEffect } from "react";
const sections = ["About", "Projects", "Experience"];
export function Theme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "day",
  );
  const next = theme === "day" ? "Night" : "Day";
  const title = "Switch to " + next.toLowerCase() + " mode";
  const manual = useRef(false);
  useEffect(() => {
    const system = matchMedia("(prefers-color-scheme: dark)");
    const follow = () => {
      if (manual.current) return;
      try {
        if (localStorage.getItem("yash-palette")) return;
      } catch {}
      setTheme(system.matches ? "night" : "day");
    };
    follow();
    system.addEventListener?.("change", follow);
    return () => system.removeEventListener?.("change", follow);
  }, []);
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  function change() {
    manual.current = true;
    setTheme(next.toLowerCase());
    try {
      localStorage.setItem("yash-palette", next.toLowerCase());
    } catch {}
  }
  return (
    <button
      type="button"
      id="palette"
      onClick={change}
      title={title}
      aria-label={title}
      data-hint={title + " without interrupting the pipeline."}
    >
      <svg className="sun" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4.4" />
        <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2.3 2.3m11.4 11.4L20 20M4 20l2.3-2.3M17.7 6.3 20 4" />
      </svg>
      <svg className="moon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M21 14A9.5 9.5 0 0 1 10 3a9 9 0 1 0 11 11Z" />
      </svg>
      <span>{next}</span>
    </button>
  );
}
export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const toggle = useRef(null);
  useEffect(() => {
    const controller = new AbortController();
    const options = { signal: controller.signal };
    function highlight() {
      const end =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      setActive(
        end
          ? "Experience"
          : sections
              .filter(
                (label) =>
                  document
                    .getElementById(label.toLowerCase())
                    .getBoundingClientRect().top <= 130,
              )
              .at(-1),
      );
    }
    highlight();
    window.addEventListener("scroll", highlight, { ...options, passive: true });
    document.addEventListener(
      "click",
      (e) => {
        if (!toggle.current.contains(e.target)) setOpen(false);
      },
      options,
    );
    document.addEventListener(
      "keydown",
      (e) => {
        if (
          e.key === "Escape" &&
          toggle.current.getAttribute("aria-expanded") === "true"
        ) {
          setOpen(false);
          toggle.current.focus();
        }
      },
      options,
    );
    return () => controller.abort();
  }, []);
  return (
    <header>
      <div className="wrap head">
        <a className="brand" href="#top">
          <span aria-hidden="true">&gt;_</span> Yash Kapure
        </a>
        <nav id="nav" aria-label="Main" className={open ? "open" : ""}>
          {sections.map((label) => (
            <a
              key={label}
              aria-current={active === label ? "location" : undefined}
              href={"#" + label.toLowerCase()}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="head-actions">
          <button
            type="button"
            id="summon"
            aria-label="Ask Pixel"
            aria-controls="ask"
            hidden
          >
            <svg className="bot" viewBox="0 0 240 224" aria-hidden="true">
              <use href="#pixel" />
            </svg>
            <span>Ask Pixel</span>
          </button>
          <Theme />
        </div>
        <button
          className="toggle"
          aria-label="Menu"
          ref={toggle}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          aria-controls="nav"
        >
          <svg>
            <use href="#menu" />
          </svg>
        </button>
      </div>
    </header>
  );
}
