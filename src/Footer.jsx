import { Dockyard } from "./Dockyard";
import { useState, useRef, useEffect } from "react";
export function Footer() {
  const [status, setStatus] = useState("");
  const timer = useRef();
  const contact = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(contact.current.textContent);
      setStatus("Copied");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(contact.current);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      setStatus("Email selected for copying");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(""), 3500);
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="contact-main">
          <div>
            <h2>Get in touch</h2>
            <p>Have a cloud engineering role or a question about a project?</p>
          </div>
          <div className="email">
            <a ref={contact} href="mailto:ypkapure74@gmail.com">
              ypkapure74@gmail.com
            </a>
            <button id="clip" onClick={copy} aria-label="Copy email address">
              <svg>
                <use href="#copy" />
              </svg>
            </button>
            <span role="status">{status}</span>
          </div>
        </div>
        <Dockyard />
        <div className="footline">
          <a href="#top" aria-label="Yash Kapure, back to top">
            Yash Kapure ↑
          </a>
          <div className="profiles">
            <a
              href="https://github.com/yashkapure-25"
              target="_blank"
              rel="noopener"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/yash-kapure-aws-devops-developer?utm_source=share_via&amp;utm_content=profile&amp;utm_medium=member_ios"
              target="_blank"
              rel="noopener"
            >
              LinkedIn
            </a>
            <a
              href="https://medium.com/@ypkapure74"
              target="_blank"
              rel="noopener"
            >
              Blog
            </a>
          </div>
          <a className="footer-cv" href="Yash-Kapure-Resume.pdf" download>
            Download résumé ↓
          </a>
        </div>
      </div>
    </footer>
  );
}
