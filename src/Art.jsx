export function Art() {
  return (
    <>
      <svg
        className="icons"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <symbol id="mail" viewBox="0 0 24 24">
          <rect x="2" y="4.5" width="20" height="15" rx="2.5" />
          <path d="m3 6 8 6a1.7 1.7 0 0 0 2 0l8-6" />
        </symbol>
        <symbol id="file" viewBox="0 0 24 24">
          <path d="M5 4a2 2 0 0 1 2-2h7l5 5v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM14 2v6h5M9 12h6m-6 4h6" />
        </symbol>
        <symbol id="pin" viewBox="0 0 24 24">
          <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="2.8" />
        </symbol>
        <symbol id="github" viewBox="0 0 24 24">
          <path
            stroke="none"
            fill="currentColor"
            d="M12 .7a11.6 11.6 0 0 0-3.66 22.6c.58.1.8-.25.8-.56v-2.2c-3.24.7-3.92-1.37-3.92-1.37-.52-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.09 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.26 3.4.97.1-.76.4-1.26.73-1.55-2.59-.29-5.31-1.29-5.31-5.75 0-1.27.45-2.31 1.2-3.13-.12-.29-.52-1.48.12-3.08 0 0 .98-.32 3.2 1.19a11.1 11.1 0 0 1 5.84 0c2.22-1.51 3.19-1.19 3.19-1.19.65 1.6.25 2.79.13 3.08.74.82 1.19 1.86 1.19 3.13 0 4.47-2.72 5.45-5.32 5.74.42.36.79 1.06.79 2.14v3.23c0 .31.21.67.81.56A11.6 11.6 0 0 0 12 .7Z"
          />
        </symbol>
        <symbol id="linkedin" viewBox="0 0 24 24">
          <path
            fill="currentColor"
            stroke="none"
            fillRule="evenodd"
            d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2ZM4.3 9h3.3v10.5H4.3zM6 3.8a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 1 0 0-3.8ZM10 9h3.1v1.45h.05c.45-.83 1.52-1.72 3.12-1.72 3.33 0 3.96 2.18 3.96 5.02v5.75h-3.3v-5.1c0-1.22-.02-2.8-1.7-2.8-1.72 0-1.97 1.33-1.97 2.71v5.19H10Z"
          />
        </symbol>
        <symbol id="menu" viewBox="0 0 24 24">
          <path d="M3 6h18M3 12h18M3 18h18" />
        </symbol>
        <symbol id="copy" viewBox="0 0 24 24">
          <rect x="8" y="8" width="13" height="13" rx="2" />
          <path d="M16 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h1" />
        </symbol>
      </svg>
      <svg
        className="icons"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="ceramic" cx=".32" cy=".21" r=".84">
            <stop stopColor="#fff" />
            <stop offset=".5" stopColor="#e7eaff" />
            <stop offset=".79" stopColor="#a1b1f3" />
            <stop offset=".94" stopColor="#7575cb" />
            <stop offset="1" stopColor="#c6b4ff" />
          </radialGradient>
          <linearGradient id="plate" x2=".4" y2="1">
            <stop stopColor="#4b568e" />
            <stop offset=".53" stopColor="#121737" />
            <stop offset="1" stopColor="#060b22" />
          </linearGradient>
          <linearGradient id="joint" x2=".9" y2=".5">
            <stop stopColor="#a792ff" />
            <stop offset=".5" stopColor="#7352ef" />
            <stop offset="1" stopColor="#4244b7" />
          </linearGradient>
          <filter id="soft" x="-70%" y="-70%" width="240%" height="240%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>
        <symbol id="pixel" viewBox="0 0 240 224">
          <ellipse
            cx="119"
            cy="212"
            rx="42"
            ry="6"
            fill="#817aff"
            opacity=".36"
            filter="url(#soft)"
          />
          <g className="hoverbot" strokeLinecap="round">
            <path
              d="M84 135C72 156 85 191 110 198Q121 202 132 198C156 191 168 158 155 135"
              fill="url(#ceramic)"
            />
            <path
              d="M97 151Q120 155 143 151L140 169Q119 183 100 169Z"
              fill="url(#plate)"
            />
            <path
              d="M110 158l5 5-5 4m10 0h9"
              fill="none"
              stroke="#7cfcff"
              strokeWidth="3"
            />
            <g transform="rotate(19 63 163)">
              <rect
                x="50"
                y="139"
                width="26"
                height="49"
                rx="14"
                fill="url(#ceramic)"
              />
              <path
                d="M52 171q12 8 22 0"
                fill="none"
                stroke="#7761e7"
                strokeWidth="4"
              />
            </g>
            <g className="arm">
              <path
                d="M170 149Q198 155 204 123"
                fill="none"
                stroke="url(#joint)"
                strokeWidth="15"
              />
              <ellipse
                cx="206"
                cy="118"
                rx="13"
                ry="19"
                transform="rotate(20 206 118)"
                fill="url(#ceramic)"
              />
            </g>
            <g className="tilt" transform="rotate(-5 118 91)">
              <path d="M119 45V19" stroke="#9694e7" strokeWidth="6" />
              <circle
                cx="119"
                cy="17"
                r="11"
                fill="#7cf8ff"
                filter="url(#soft)"
              />
              <circle cx="119" cy="17" r="7" fill="#acfcfa" />
              <rect
                x="26"
                y="72"
                width="184"
                height="51"
                rx="20"
                fill="url(#joint)"
                stroke="#bcb7ff"
                strokeWidth="2"
              />
              <path
                d="M41 80Q43 32 116 32Q194 32 195 88Q201 154 119 154Q30 154 41 80"
                fill="url(#ceramic)"
                stroke="#c0beff"
                strokeWidth="1.6"
              />
              <rect
                x="54"
                y="53"
                width="128"
                height="84"
                rx="38"
                fill="url(#plate)"
                stroke="#878bd0"
                strokeWidth="2"
              />
              <path
                d="M65 80Q74 57 113 60"
                stroke="#bdcbff"
                strokeWidth="4"
                fill="none"
                opacity=".38"
              />
              <g className="look">
                <g className="eyes" fill="#70f6ff">
                  <g filter="url(#soft)">
                    <rect x="83" y="81" width="14" height="26" rx="7" />
                    <rect x="140" y="81" width="14" height="26" rx="7" />
                  </g>
                  <rect x="83" y="81" width="14" height="26" rx="7" />
                  <rect x="140" y="81" width="14" height="26" rx="7" />
                </g>
              </g>
              <path
                className="smile"
                d="M108 109q10 12 21 0"
                fill="none"
                stroke="#87faff"
                strokeWidth="4"
              />
              <path
                d="M76 109h7M154 109h7"
                stroke="#ff93de"
                strokeWidth="4"
                opacity=".85"
              />
            </g>
          </g>
        </symbol>
      </svg>
    </>
  );
}
