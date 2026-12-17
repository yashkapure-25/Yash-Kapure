export function Hero() {
  return (
    <div className="hero-line">
      <div className="profile">
        <div className="identity">AWS Cloud &amp; DevOps Engineer</div>
        <h1>
          Yash{" "}
          <span>
            Kapure
            <svg
              viewBox="0 0 270 16"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M4 12Q79 1 139 7T264 5" />
            </svg>
          </span>
        </h1>
        <p className="pitch">
          I build{" "}
          <a
            href="./aws.html"
            data-hint="See how I connect a website, application servers and a database on AWS."
          >
            AWS infrastructure
          </a>
          , automate{" "}
          <a
            href="#pipeline"
            data-hint="Follow a commit through Jenkins, pytest, Docker and Kubernetes on the conveyor below."
          >
            CI/CD pipelines
          </a>{" "}
          and keep{" "}
          <a
            href="./aws.html?view=health"
            data-hint="Watch the load balancer check the application after deployment. See what a 200 OK response means."
          >
            applications healthy
          </a>{" "}
          after release.
        </p>
        <div className="actions">
          <a className="btn primary" href="#projects">
            View projects
          </a>
          <a
            className="btn resume"
            href="Yash-Kapure-Resume.pdf"
            target="_blank"
            rel="noopener"
          >
            <svg>
              <use href="#file" />
            </svg>
            Résumé
          </a>
          <a
            className="social-link"
            aria-label="GitHub"
            data-hint="Explore Yash’s code and AWS repositories on GitHub."
            href="https://github.com/yashkapure-25"
            target="_blank"
            rel="noopener"
          >
            <svg>
              <use href="#github" />
            </svg>
          </a>
          <a
            className="social-link"
            aria-label="LinkedIn"
            data-hint="Connect with Yash on LinkedIn."
            href="https://www.linkedin.com/in/yash-kapure-aws-devops-developer?utm_source=share_via&amp;utm_content=profile&amp;utm_medium=member_ios"
            target="_blank"
            rel="noopener"
          >
            <svg>
              <use href="#linkedin" />
            </svg>
          </a>
          <a
            className="social-link"
            aria-label="Email Yash"
            href="mailto:ypkapure74@gmail.com"
            data-hint="Email Yash directly about a role or project."
          >
            <svg aria-hidden="true">
              <use href="#mail" />
            </svg>
          </a>
        </div>
      </div>
      <div className="companion">
        <button
          id="meet"
          aria-label="Ask Pixel a question"
          aria-controls="ask"
          className="bot-start"
        >
          <svg className="bot" viewBox="0 0 240 224" aria-hidden="true">
            <use href="#pixel" />
          </svg>
        </button>
        <section
          className="coach"
          id="coach"
          aria-label="Pixel, your interactive guide"
        >
          <div className="guide-copy">
            <span className="spark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M10 2Q10 11 2 12Q10 13 10 22Q11 13 19 12Q11 11 10 2ZM19 2V8M16 5H22" />
              </svg>
            </span>
            <span className="coach-name">Pixel · AI guide</span>
            <span id="hint" role="status" aria-live="polite">
              Hi, I’m Pixel. Point at an underlined phrase or a pipeline stage
              and I’ll explain it.
            </span>
            <div id="reply" hidden aria-live="polite" aria-atomic="true">
              <div id="reply-text"></div>
              <a id="source" hidden></a>
            </div>
          </div>
          <div className="ask-tools">
            <form id="ask">
              <label htmlFor="query" className="prompt-sign" aria-hidden="true">
                &gt;_
              </label>
              <input
                id="query"
                aria-label="Ask Pixel a question"
                maxLength="600"
                placeholder="Ask Pixel…"
                autoComplete="off"
                required
              />
              <button type="submit">Ask</button>
            </form>
            <button
              id="hear"
              aria-label="Read Pixel’s explanations aloud"
              aria-pressed="false"
              hidden
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 9h4l5-5v16l-5-5H3Z" />
                <path className="sound-on" d="M16 8q4 4 0 8M19 5q7 7 0 14" />
                <path className="sound-off" d="m16 9 6 6m-6 0 6-6" />
              </svg>
              <span>Voice off</span>
            </button>
            <button
              id="reset-answer"
              aria-label="Clear Pixel’s answer"
              title="Clear answer"
              hidden
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
