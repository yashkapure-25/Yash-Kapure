import React, { useState, useRef, useLayoutEffect } from "react";
import { projects } from "./projects.js";
function DateLabel({ month }) {
  const text = new Date(month + "-01T00:00:00Z").toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  return <time dateTime={month}>{text}</time>;
}
function Tags({ list }) {
  return list.length ? (
    <span className="tags">
      {list.map((tag) => (
        <span key={tag}>{tag}</span>
      ))}
    </span>
  ) : null;
}
function Card({ project, select }) {
  const { title, image, month, summary, tags, topics } = project;
  return (
    <button
      type="button"
      className="card"
      aria-haspopup="dialog"
      aria-label={"View project details for " + title}
      onClick={() => select(project)}
    >
      <img alt="" src={image + ".svg"} width="700" height="336" />
      <span className="card-body">
        <span className="project-date">
          {title === "ResilioOps" && (
            <span className="spotlight">Project spotlight</span>
          )}
          <DateLabel month={month} />
        </span>
        <span className="title">{title}</span>
        <span className="summary">{summary}</span>
        <Tags list={tags} />
        <span className="more">
          {topics.length ? "Read case study" : "Get in touch"}
        </span>
      </span>
    </button>
  );
}
function Details({ project }) {
  return (
    <>
      <div className="meta">
        Project overview · <DateLabel month={project.month} />
      </div>
      <h2 id="project-title">{project.title}</h2>
      <p>{project.summary}</p>
      {project.topics.map(([title, text]) => (
        <React.Fragment key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </React.Fragment>
      ))}
      <Tags list={[...project.tags, ...project.tools]} />
      {project.links.map(([label, url]) => (
        <a
          key={url}
          className="repository"
          href={url}
          target="_blank"
          rel="noopener"
        >
          {label}
        </a>
      ))}
    </>
  );
}
export function Projects() {
  const [project, select] = useState(null);
  const dialog = useRef(null);
  useLayoutEffect(() => {
    if (project) {
      dialog.current.showModal();
      dialog.current.scrollTop = 0;
    }
  }, [project]);
  function backdrop(event) {
    const el = dialog.current;
    if (event.target !== el) return;
    const { left, right, top, bottom } = el.getBoundingClientRect();
    if (
      event.clientX < left ||
      event.clientX > right ||
      event.clientY < top ||
      event.clientY > bottom
    )
      el.close();
  }
  return (
    <>
      <section className="wrap" id="projects" style={{ rowGap: 0 }}>
        <div className="section-head">
          <h2>Featured projects</h2>
          <a
            className="gh"
            href="https://github.com/yashkapure-25"
            target="_blank"
            rel="noopener"
          >
            <svg>
              <use href="#github" />
            </svg>
            View GitHub
          </a>
        </div>
        <div className="cards" id="cards">
          {projects.map((p) => (
            <Card key={p.title} project={p} select={select} />
          ))}
        </div>
        <section id="publications" aria-labelledby="publications-title">
          <style>{`
            #publications {
              grid-column: 1 / -1;
              display: grid;
              grid-template-columns: 27% minmax(0,1fr); column-gap:6%;
              margin-top: clamp(36px, 5vw, 72px);
              border-top: 1px solid var(--line);
              padding-top: clamp(28px, 4vw, 54px);
              scroll-margin-top: 90px;
            }
            #publications article {min-width:0; max-width:76ch}
            #publications .paper-date {
              color:var(--mint); font:500 .88rem/1.6 var(--mono);
              display:flex; gap:10px; align-items:center;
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
      <dialog
        ref={dialog}
        onClose={() => select(null)}
        onClick={backdrop}
        aria-labelledby="project-title"
      >
        <button
          className="close"
          onClick={() => dialog.current.close()}
          aria-label="Close project"
        >
          <svg viewBox="0 0 24 24">
            <path d="m5 5 14 14M19 5 5 19" />
          </svg>
        </button>
        <div id="detail">{project && <Details project={project} />}</div>
      </dialog>
    </>
  );
}
