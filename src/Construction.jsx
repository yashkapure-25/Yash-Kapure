import "./construction.css";

const floors = [
  ["Amazon S3", "Website", "#7ce4ba"],
  ["Amazon RDS", "Database", "#79bbff"],
  ["Amazon EC2", "Application", "#ffbc61"],
  ["Load balancer", "Traffic", "#c7adff"],
];
const range = (n) => Array.from({ length: n }, (_, i) => i);

function Builder({
  x,
  y,
  flip = false,
  job = "hammer",
  skin = "#f5b489",
  coat = "#ff893f",
  hat = "#ffcd41",
  scale = 1,
}) {
  return (
    <g
      className="builder-person"
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
    >
      <ellipse rx="17" ry="3.4" fill="#080f2b" opacity=".43" />
      <g strokeLinecap="round" fill="none">
        <path d="M-5-22 -10-2M4-22 10-3" stroke="#233458" strokeWidth="9" />
        <path d="M-12-2h8M8-2h8" stroke="#111a36" strokeWidth="6" />
        <path d="M-6-37 -13-27 -6-19" stroke="#404f79" strokeWidth="8" />
      </g>
      <path d="M-9-19 -10-37 Q-1-46 9-38 L10-19Z" fill={coat} />
      <path
        d="M-6-38 -4-22M5-38 7-22M-9-26H10"
        fill="none"
        stroke="#fff1a6"
        strokeWidth="2.7"
      />
      <path d="M-9-20H10" stroke="#29355a" strokeWidth="4" />
      <rect x="-2" y="-22" width="5" height="4" rx="1" fill="#f2b956" />
      <g className={job === "plan" ? "look-down" : ""}>
        <rect x="-4" y="-47" width="9" height="9" rx="3" fill={skin} />
        <rect x="-8" y="-57" width="18" height="16" rx="6" fill={skin} />
        <path d="M-9-55H0L-4-50V-44L-9-46Z" fill="#38283a" />
        <circle cx="6" cy="-49" r="1.45" fill="#21223f" />
        <path d="M5-44l3-1" stroke="#81423a" strokeWidth="1.3" />
        <path d="M-11-54Q-10-65 0-65T11-54Z" fill={hat} />
        <path
          d="M-11-54H14M0-64V-58"
          stroke={hat}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path d="M-7-58l3-3" stroke="white" opacity=".7" strokeWidth="2" />
      </g>
      {job === "plan" && (
        <g>
          <path
            d="M4-28l5-12 22 4-6 13Z"
            fill="#9dd8ff"
            stroke="#f0fcff"
            strokeWidth="2"
          />
          <path d="M13-35l10 2-1 5-10-2z" fill="none" stroke="#4263b5" />
        </g>
      )}
      <g transform="translate(6 -35)">
        <g className={job}>
          <path
            d="M0 0l5 10 10-3"
            stroke="#354970"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {job === "hammer" && (
            <g>
              <path d="M14 12 22-11" stroke="#ce7943" strokeWidth="4" />
              <path d="M15-15l16 6-2 7-16-6z" fill="#d4e1fb" />
            </g>
          )}
          {job === "weld" && (
            <g>
              <path d="M15 6l18 7" stroke="#8bdcff" strokeWidth="4" />
              <path
                className="sparkles"
                d="M34 13l10-6m-10 6 11 4m-11-4 5 11m-5-11-2-11"
                stroke="#ffe68f"
                strokeWidth="2"
              />
            </g>
          )}
          <circle cx="15" cy="7" r="4.5" fill="#ffd373" />
        </g>
      </g>
    </g>
  );
}
function Crane({ level, working }) {
  const bottom = 271 - level * 49;
  return (
    <g strokeLinejoin="round">
      <g stroke="#ffb348" strokeWidth="4" fill="none">
        <path d="M53 320V44L65 9 77 44V320M13 42H388V56H13Z" />
        {range(10).map((i) => (
          <path
            key={i}
            d={`M54 ${55 + i * 26}l22 13-22 13`}
            strokeWidth="2.6"
          />
        ))}
        {range(15).map((i) => (
          <path
            key={i}
            d={`M${14 + i * 25} 55l12-12 12 12`}
            strokeWidth="2.5"
          />
        ))}
        <path d="M14 42 65 9 275 42M65 9 167 42" strokeWidth="2" />
      </g>
      <rect x="11" y="57" width="34" height="23" fill="#e68a3a" />
      <rect x="74" y="57" width="36" height="30" rx="3" fill="#ffc443" />
      <path fill="#254774" d="M79 61H104V78H79Z" />
      <path d="M87 61V78" stroke="#ffe691" strokeWidth="2" />
      <rect x="253" y="42" width="40" height="17" rx="4" fill="#ea7f32" />
      {working && (
        <g clipPath="url(#hoist)">
          <g
            key={level}
            className={working ? "lift-cable" : ""}
            style={{ "--drop": bottom - 105 + "px" }}
          >
            <path
              d="M267-200V76H279V-200"
              stroke="#1b2749"
              strokeWidth="2.5"
              fill="none"
            />
            <path
              d="M249 104 273 78 297 104"
              stroke="#1b2749"
              strokeWidth="2"
              fill="none"
            />
            <rect x="264" y="70" width="18" height="13" rx="2" fill="#ffad3f" />
            {working && (
              <rect
                x="171"
                y="99"
                width="204"
                height="7"
                fill="#ffbd53"
                className="beam"
              />
            )}
          </g>
        </g>
      )}
    </g>
  );
}
export function Construction({ step, inspect, selected, paused }) {
  const level = Math.min(step, 3),
    roof = 271 - level * 49;
  const status = step === 5 ? "200 OK" : step === 6 ? "503" : "GET /health";
  const signal = step === 5 ? "#65ffc4" : step === 6 ? "#ff859e" : "#ffcc73";
  function action(i, label) {
    return {
      role: "button",
      tabIndex: 0,
      "aria-label": label,
      "aria-pressed": selected === i,
      onClick: () => inspect(i),
      onKeyDown: (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          inspect(i);
        }
      },
    };
  }
  return (
    <svg
      className={
        "aws-map site-scene" +
        (paused ? " still" : "") +
        (step >= 4 ? " finished" : "")
      }
      viewBox="0 0 540 380"
      role="group"
      aria-label="Five workers build the AWS application one floor at a time"
      fill="none"
      stroke="none"
    >
      <defs>
        <clipPath id="hoist">
          <rect y="57" width="540" height="300" />
        </clipPath>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#172959" />
          <stop offset=".58" stopColor="#7064b2" />
          <stop offset="1" stopColor="#ffb481" />
        </linearGradient>
        <linearGradient id="glass">
          <stop stopColor="#384f86" />
          <stop offset="1" stopColor="#182e56" />
        </linearGradient>
        <pattern
          id="cityWindows"
          width="14"
          height="18"
          patternUnits="userSpaceOnUse"
        >
          <rect x="3" y="4" width="5" height="8" fill="#e7beff" opacity=".26" />
        </pattern>
      </defs>
      <path fill="url(#sky)" d="M0 0H540V380H0Z" />
      <circle cx="460" cy="67" r="47" fill="#ffcb8b" opacity=".13" />
      <circle cx="460" cy="67" r="34" fill="#ffe0a9" />
      {range(24).map((i) => (
        <circle
          key={i}
          cx={(i * 103) % 540}
          cy={8 + ((i * 29) % 143)}
          r={i % 3 === 0 ? 1.6 : 0.8}
          fill="#fff"
          opacity=".6"
        />
      ))}
      <path
        d="M393 88h98m-75 7h104M93 130h89"
        stroke="#ffd4d8"
        strokeWidth="4"
        opacity=".45"
        strokeLinecap="round"
      />
      {range(18).map((i) => (
        <g
          key={i}
          transform={`translate(${i * 31 - 7} ${176 + ((i * 73) % 104)})`}
        >
          <rect width="38" height="162" fill={i % 2 ? "#474d84" : "#323969"} />
          <rect width="38" height="162" fill="url(#cityWindows)" />
        </g>
      ))}
      <path d="M0 306H540V380H0Z" fill="#243454" />
      <path d="M0 321H540V380H0Z" fill="#35496d" />
      <path
        stroke="#7685aa"
        opacity=".4"
        d="M0 350H540M0 373H540M160 322l-68 58M380 322l68 58M270 322v58"
      />
      <g stroke="#ffbc61" strokeWidth="3" opacity=".86" fill="none">
        <path d="M416 321V116M479 321V116" />
        {range(4).map((i) => (
          <path
            key={i}
            d={`M416 ${124 + i * 49}h63l-63 49h63l-63-49`}
            strokeWidth="2"
          />
        ))}
      </g>
      <Crane level={level} working={step < 4} />
      <rect x="145" y="317" width="276" height="10" rx="3" fill="#11203a" />
      <g {...action(0, "Browser")} className="service built">
        <rect
          className="outline"
          x="12"
          y="169"
          width="112"
          height="45"
          rx="8"
          fill="#182748"
          stroke="#78d7ff"
        />
        <text x="68" y="197" textAnchor="middle" fontSize="18" fill="#bcf4ff">
          Browser
        </text>
        <path
          d={`M124 191H137V${roof + 24}H157l-6-5m6 5-6 5`}
          fill="none"
          stroke="#7eeffe"
          strokeWidth="2.5"
          strokeDasharray="5 4"
          className="wire"
        />
      </g>
      {floors.map(([name, sub, color], i) => {
        const ready = i <= level,
          y = 271 - i * 49;
        return (
          <g
            key={name}
            transform={`translate(158 ${y})`}
            {...action([1, 4, 3, 2][i], name)}
            className={"service " + (ready ? "built" : "waiting")}
          >
            <g className={ready ? "floor-up" : "frame-only"}>
              <path
                d="M230 0l22-10v49l-22 10Z"
                fill="#19274b"
                stroke="#687db2"
              />
              <path d="M0 0 22-10H252L230 0Z" fill="#8ba0cc" />
              <rect
                className="outline"
                width="230"
                height="49"
                fill="url(#glass)"
                stroke="#738bc0"
                strokeWidth="2"
              />
              {ready && (
                <>
                  {[6, 195].map((x) => (
                    <g key={x}>
                      <rect
                        x={x}
                        y="8"
                        width="29"
                        height="32"
                        rx="2"
                        fill="#101f41"
                      />
                      {range(2).map((j) => (
                        <rect
                          key={j}
                          x={x + 4 + j * 12}
                          y="12"
                          width="9"
                          height="24"
                          fill={step === 5 ? "#91ffe2" : color}
                          opacity={step === 6 ? 0.2 : 0.84}
                        />
                      ))}
                    </g>
                  ))}
                  <rect width="230" height="5" fill={color} />
                  <text
                    x="115"
                    y="24"
                    fontWeight="700"
                    fontSize="18"
                    fill="#fff"
                    textAnchor="middle"
                  >
                    {name}
                  </text>
                  <text
                    x="115"
                    y="41"
                    fontSize="14"
                    textAnchor="middle"
                    fill={color}
                  >
                    {sub}
                  </text>
                </>
              )}
              {!ready && (
                <text
                  x="115"
                  y="32"
                  fontSize="17"
                  fill="#eef2ff"
                  textAnchor="middle"
                >
                  {name}
                </text>
              )}
            </g>
          </g>
        );
      })}
      {step >= 4 && (
        <g className="roof-sign">
          <path d="M217 124v-22m112 22v-22" stroke="#182544" strokeWidth="6" />
          <rect
            x="187"
            y="73"
            width="172"
            height="38"
            rx="6"
            fill="#09162a"
            stroke={signal}
            strokeWidth="2.5"
          />
          <circle
            cx="205"
            cy="92"
            r="5"
            fill={signal}
            className={step === 4 ? "sparkles" : ""}
          />
          <text
            x="281"
            y="100"
            fontFamily="var(--mono)"
            fontWeight="700"
            fontSize="23"
            textAnchor="middle"
            fill={signal}
          >
            {status}
          </text>
        </g>
      )}
      <g style={{ transform: `translateY(${roof}px)` }} className="roof-team">
        <Builder x={164} y={-2} job="hammer" flip={step >= 4} scale={0.78} />
        <Builder
          x={450}
          y={0}
          flip
          skin="#ad6845"
          hat="#ff8552"
          coat="#48cccf"
          job="weld"
          scale={0.83}
        />
      </g>
      <g className="supply-run">
        <Builder
          x={52}
          y={351}
          job="push"
          skin="#c6825c"
          hat="#fff2b8"
          coat="#35b8c6"
        />
        <path
          d="M71 321 118 335 131 308H88L86 325"
          fill="#ffa244"
          stroke="#243558"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path d="M92 307l6-10h24l3 10" fill="#bf5d40" />
        <circle
          cx="119"
          cy="344"
          r="10"
          fill="#122342"
          stroke="#9ba9c4"
          strokeWidth="3"
        />
      </g>
      <Builder x={481} y={346} job="plan" flip hat="#fff" skin="#e6a47f" />
      <Builder
        x={348}
        y={366}
        job="hammer"
        skin="#995330"
        coat="#ff7748"
        flip
      />
      {range(3).map((i) => (
        <rect
          key={i}
          x={265 + i * 7}
          y={354 - i * 10}
          width={60 - i * 9}
          height="9"
          rx="2"
          fill={i === 1 ? "#ffcd83" : "#d88056"}
        />
      ))}
      {[15, 180, 518].map((x) => (
        <g key={x} transform={`translate(${x} 357)`}>
          <path d="M-9 0 0-25 9 0Z" fill="#ff8545" />
          <path d="M-5-10H5" stroke="#fff" strokeWidth="5" />
          <rect x="-13" width="26" height="5" fill="#142340" />
        </g>
      ))}
    </svg>
  );
}
