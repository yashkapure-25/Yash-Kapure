import { useEffect, useRef, useState } from "react";
import "./dockyard.css";

const row = (n) => Array.from({ length: n }, (_, i) => i);
const ease = (t) => t * t * (3 - 2 * t);
const part = (time, start, end) =>
  ease(Math.max(0, Math.min(1, (time - start) / (end - start))));

// The crane and vessel share one clock so that the load stays on the deck.
export function position(t) {
  const approach = part(t, 0, 3),
    sail = part(t, 13, 20);
  const lift = part(t, 3, 4.6),
    transfer = part(t, 4.6, 6.6),
    lower = part(t, 6.6, 8);
  const shift = (approach - 1) * 690 + 570 * sail;
  const x = 12 + 302 * transfer,
    y = 136 - 75 * lift + 71 * lower;
  const bob = Math.sin(t * 2.2) * 1.6 * (1 - part(t, 2, 3) + part(t, 8, 9));
  return {
    boat: `translate(${shift} ${bob})`,
    box: `translate(${x + 570 * sail} ${y + (t >= 8 ? bob : 0)})`,
    hook: `translate(${x + 128 - 220 * part(t, 9.5, 12)} ${y - (y - 62) * part(t, 8, 9.5)})`,
  };
}

function Harbor() {
  return (
    <>
      <defs>
        <linearGradient id="port-sky" x2="0" y2="1">
          <stop stopColor="#172755" />
          <stop offset=".5" stopColor="#8468bf" />
          <stop offset=".86" stopColor="#ffb794" />
        </linearGradient>
        <linearGradient id="port-sea" x2="0" y2="1">
          <stop stopColor="#3b86ab" />
          <stop offset="1" stopColor="#11284b" />
        </linearGradient>
        <linearGradient id="whale-paint" x2=".1" y2="1">
          <stop stopColor="#38ccff" />
          <stop offset=".65" stopColor="#137bee" />
          <stop offset="1" stopColor="#17468e" />
        </linearGradient>
        <clipPath id="cable-clip">
          <rect x="0" y="38" width="760" height="183" />
        </clipPath>
        <pattern
          id="steel"
          patternUnits="userSpaceOnUse"
          width="12"
          height="80"
        >
          <rect width="9" height="80" fill="#fff" opacity=".13" />
        </pattern>
      </defs>
      <rect width="760" height="290" fill="url(#port-sky)" />
      <circle cx="662" cy="81" r="57" fill="#ffe6b4" opacity=".13" />
      <circle cx="662" cy="81" r="38" fill="#fff0c8" />
      {row(24).map((i) => (
        <circle
          key={i}
          cx={(i * 97) % 760}
          cy={5 + ((i * 71) % 105)}
          r={i % 2 ? 1 : 1.6}
          fill="#fff"
          opacity=".6"
        />
      ))}
      <path
        d="M576 98h86m-38 10h96M255 75h112m-48 10h80"
        stroke="#ffdbd7"
        strokeWidth="5"
        strokeLinecap="round"
        opacity=".5"
      />
      <path
        d="M545 72q8-7 16 1 5-10 16-9m-61 27q6-6 12 0 5-7 12-6"
        stroke="#172951"
        strokeWidth="3"
        fill="none"
      />
      {row(31).map((i) => (
        <g key={i} transform={`translate(${i * 26} ${145 + ((i * 67) % 55)})`}>
          <rect width="28" height="92" fill={i % 2 ? "#44477b" : "#353966"} />
          <path
            d="M5 10h16M5 20h16M5 30h16"
            stroke="#ffd79b"
            opacity=".48"
            strokeDasharray="3 4"
            strokeWidth="5"
          />
        </g>
      ))}
      <g fill="none" stroke="#334169" strokeWidth="5">
        <path d="M587 210V116l35 94m-69-93h97m-91 0 28-27 54 27M262 205V130l-42 75m-10-75h95" />
      </g>
      <path d="M682 211l10-80h23l10 80" fill="#ffefda" />
      <path d="M690 149h27l3 16h-32zm-4 34h36l2 15h-40z" fill="#ec595b" />
      <path d="M687 129v-16l16-13 17 13v16z" fill="#14274c" />
      <rect x="694" y="114" width="19" height="12" fill="#ffe899" />
      <path d="M0 212H760V290H0Z" fill="url(#port-sea)" />
      {row(54).map((i) => (
        <path
          key={i}
          d={`M${(i * 83) % 760} ${216 + ((i * 17) % 72)}h${6 + ((i * 13) % 41)}`}
          stroke={(i * 83) % 760 > 620 ? "#ffc791" : "#8cddff"}
          strokeWidth="2"
          strokeLinecap="round"
          opacity=".4"
        />
      ))}
      <g stroke="#f9ad49" strokeWidth="4" fill="none">
        <path d="M68 220V27H97V220M12 25H485V38H12ZM12 25 82 4 335 25" />
        {row(7).map((i) => (
          <path
            key={i}
            d={`M68 ${38 + i * 26}l29 13-29 13`}
            strokeWidth="2.8"
          />
        ))}
        {row(19).map((i) => (
          <path key={i} d={`M${12 + i * 25} 38l13-13 12 13`} strokeWidth="2" />
        ))}
      </g>
      <rect x="11" y="38" width="41" height="27" fill="#c56530" />
      <rect x="94" y="40" width="35" height="31" rx="3" fill="#ffb350" />
      <path d="M99 45h25v17H99Z" fill="#143762" />
    </>
  );
}
function DockerShip() {
  return (
    <>
      <path
        d="M202 265Q155 259 131 265M226 270H162M247 278H191"
        stroke="#d2faff"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M250 239q-58-2-66-53-27-9-28-31 25-1 38 21 7-31 32-31 2 28-22 42 14 28 57 21"
        fill="url(#whale-paint)"
        stroke="#79e3ff"
        strokeWidth="2"
      />
      <path d="M245 222V144h54v78Z" fill="#f1f4ff" />
      <path d="M253 144V121h10v23m6-12h19v12" fill="#2d3964" />
      <path d="M238 145h69v8h-69z" fill="#ff9666" />
      {row(3).map((i) => (
        <path
          key={i}
          d={`M252 ${162 + i * 15}h42`}
          stroke="#255284"
          strokeWidth="8"
          strokeDasharray="10 5"
        />
      ))}
      <path
        d="M206 214H574q30-2 52-21 17 70-76 77H319q-78 0-113-56"
        fill="url(#whale-paint)"
        stroke="#6de4ff"
        strokeWidth="3"
      />
      <path
        d="M270 259q126 13 335-9-19 22-86 21H329q-34 0-59-12"
        fill="#98e8ff"
      />
      <circle cx="584" cy="227" r="7" fill="#0a2752" />
      <circle cx="586" cy="225" r="2.5" fill="#fff" />
      <path
        d="M586 245q18 4 30-11"
        fill="none"
        stroke="#102c56"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M353 250q27-12 44 0-20 31-44 0" fill="#1350ac" />
      <g fill="white">
        {[0, 1, 2, 3, 5, 6, 7, 11].map((i) => (
          <rect
            key={i}
            x={404 + (i % 4) * 10}
            y={242 - Math.floor(i / 4) * 9}
            width="9"
            height="8"
            rx="1"
          />
        ))}
        <text x="451" y="248" fontSize="26" fontWeight="700">
          docker
        </text>
      </g>
    </>
  );
}
function ContactContainer() {
  return (
    <g>
      <rect
        width="256"
        height="82"
        rx="4"
        fill="#153769"
        stroke="#9ddfff"
        strokeWidth="3"
      />
      <rect x="4" y="4" width="248" height="74" fill="url(#steel)" />
      <rect
        x="11"
        y="10"
        width="234"
        height="62"
        rx="4"
        fill="#0d2243"
        stroke="#78cfff"
      />
      <text
        x="128"
        y="35"
        fill="#74f6e0"
        textAnchor="middle"
        fontWeight="700"
        fontSize="22"
      >
        Yash Kapure
      </text>
      <text x="128" y="59" fill="white" fontSize="18" textAnchor="middle">
        ypkapure74@gmail.com
      </text>
    </g>
  );
}
export function Dockyard() {
  const root = useRef(null),
    ship = useRef(null),
    box = useRef(null),
    hook = useRef(null);
  const [phase, setPhase] = useState("ready");
  const elapsed = useRef(0);
  function draw(t) {
    const pose = position(t);
    ship.current.setAttribute("transform", pose.boat);
    box.current.setAttribute("transform", pose.box);
    hook.current.setAttribute("transform", pose.hook);
  }
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let observer;
    function setup() {
      observer?.disconnect();
      if (media.matches) {
        elapsed.current = 12;
        draw(12);
        setPhase("static");
        return;
      }
      elapsed.current = 0;
      draw(0);
      setPhase("ready");
      if (!window.IntersectionObserver) {
        setPhase("running");
        return;
      }
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            observer.disconnect();
            setPhase("running");
          }
        },
        { threshold: 0.32 },
      );
      observer.observe(root.current);
    }
    setup();
    media.addEventListener("change", setup);
    return () => {
      observer?.disconnect();
      media.removeEventListener("change", setup);
    };
  }, []);
  useEffect(() => {
    if (phase !== "running") return;
    let id, prev;
    function frame(now) {
      if (prev != null && !document.hidden)
        elapsed.current += Math.min(100, now - prev) / 1000;
      prev = now;
      draw(elapsed.current);
      if (elapsed.current < 20) id = requestAnimationFrame(frame);
      else setPhase("done");
    }
    id = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(id);
  }, [phase]);
  function toggle() {
    if (phase === "done") {
      elapsed.current = 0;
      draw(0);
    }
    setPhase(phase === "running" ? "paused" : "running");
  }
  return (
    <div ref={root} className="dockyard" data-voyage={phase}>
      <svg
        viewBox="0 0 760 290"
        role="img"
        aria-label="At the dockyard, a crane loads Yash’s contact container onto a blue Docker whale ship that sails out to sea."
        stroke="none"
      >
        <Harbor />
        <g className="vessel" ref={ship} transform="translate(-690 0)">
          <DockerShip />
        </g>
        <g fill="#141e3b">
          <path d="M0 217h213v19H0ZM25 236h18v36H25zm81 0h18v32h-18zm74 0h18v32h-18z" />
          <path
            d="M0 221H211"
            stroke="#ffd67d"
            strokeWidth="6"
            strokeDasharray="16 8"
          />
          {row(3).map((i) => (
            <circle
              key={i}
              cx={33 + i * 75}
              cy="241"
              r="10"
              stroke="#596b8c"
              strokeWidth="4"
            />
          ))}
        </g>
        <g clipPath="url(#cable-clip)">
          <g ref={hook} transform="translate(140 136)">
            <path
              d="M-6-220V-18H6V-220M-80 0 0-18 80 0"
              stroke="#192d50"
              strokeWidth="3"
              fill="none"
            />
            <rect x="-11" y="-28" width="22" height="15" fill="#ffba43" />
            <rect x="-89" y="-6" width="178" height="6" fill="#ffbc53" />
          </g>
        </g>
        <g className="contact-box" ref={box} transform="translate(12 136)">
          <a
            href="mailto:ypkapure74@gmail.com"
            tabIndex={-1}
            aria-label="Email Yash"
          >
            <ContactContainer />
          </a>
        </g>
      </svg>
      {phase !== "static" && (
        <button className="voyage-control" type="button" onClick={toggle}>
          {phase === "running"
            ? "Ⅱ Pause"
            : phase === "done"
              ? "↻ Replay"
              : "▶ Sail"}
        </button>
      )}
    </div>
  );
}
