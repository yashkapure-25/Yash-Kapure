            }
            #publications h3 {
              margin:12px 0 16px; font-size:clamp(1.35rem,2vw,1.8rem);
              line-height:1.24; letter-spacing:-.03em; text-wrap:balance;
            }
            #publications p {color:var(--body); line-height:1.65; font-size:1.05rem}
            #publications .citation {
              margin:20px 0 24px; padding-left:16px;
              border-left:2px solid var(--accent); font-size:.94rem;
            }
            #publications cite {display:block; color:var(--ink); margin-bottom:4px}
            #publications a {
              display:inline-flex; align-items:center; gap:10px;
              background:var(--accent); color:var(--bg);
              font:650 1rem/1.3 var(--sans); padding:13px 19px;
              border-radius:9px; text-decoration:none;
            }
            #publications a:hover {background:var(--mint)}
            #publications a:focus-visible {outline:2px solid var(--ink);outline-offset:4px}
            @media(max-width:1080px) { #publications {grid-template-columns:25% minmax(0,1fr); column-gap:4%} }
            @media(max-width:870px) {
              #publications {display:block}
              #publications h2 {margin-bottom:24px}
            }
          `}</style>
          <h2 id="publications-title">Publications</h2>
          <article>
            <div className="paper-date">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M5 3h10l4 4v14H5zM14 3v5h5M8 12h8M8 16h6" />
              </svg>
              IJEDR · <time dateTime="2026-04">April 2026</time>
            </div>
            <h3>IntelliBug: A Cloud-Native AI Middleware Platform for Automated Bug Prioritization and Developer Assignment</h3>
            <p>We tested IntelliBug across two organizations. It correctly classified 26 of 29 bug reports and assigned work based on each developer’s skills and workload.</p>
            <p className="citation">
              <cite>International Journal of Engineering Development and Research</cite>
              Vol. 14, Issue 2 · pp. 547–554 · IJEDR2602360
            </p>
            <a href="/IJEDR2602360.pdf" target="_blank" rel="noopener noreferrer">
              Read paper (PDF)
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 19 19 5M6 5h13v13"/>
              </svg>
            </a>
          </article>
        </section>
      </section>
