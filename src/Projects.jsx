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
      <section className="wrap" id="projects">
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
        <section aria-labelledby="publications-title" style={{ marginTop: "3rem", borderTop: "1px solid var(--line)", paddingTop: "2rem" }}>
          <h2 id="publications-title">Publications</h2>
          <h3>IntelliBug: A Cloud-Native AI Middleware Platform for Automated Bug Prioritization and Developer Assignment</h3>
          <p>In this paper, we evaluated IntelliBug across two organizations. It correctly classified 26 of 29 bug reports.</p>
          <p><cite>International Journal of Engineering Development and Research (IJEDR)</cite>, Volume 14, Issue 2, April 2026, pages 547–554.</p>
          <p>Paper ID IJEDR2602360 · ISSN 2321-9939</p>
          <a style={{textDecoration:"underline",textUnderlineOffset:"4px"}} href="/IJEDR2602360.pdf" target="_blank" rel="noopener noreferrer">Read the published paper (PDF)</a>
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
