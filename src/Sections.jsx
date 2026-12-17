import React, { useState, useRef, useEffect } from "react";
import { glossary } from "./glossary";
export function About() {
  return (
    <section className="wrap split" id="about">
      <h2>About me</h2>
      <div className="bio">
        <p>
          I'm Yash Pramod Kapure, a cloud and DevOps engineer based in Mumbai.
          My background in full-stack development shapes how I work with
          infrastructure. I like to follow a request from the browser to the
          database and understand what happens at each step.
        </p>
        <p>
          I started by deploying Python and Django applications on AWS. Today my
          work focuses on making deployments repeatable and keeping applications
          available as traffic changes.
        </p>
      </div>
    </section>
  );
}
export function Education() {
  const timeline = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    });
    observer.observe(timeline.current);
    return () => observer.disconnect();
  }, []);
  return (
    <section className="wrap split" id="education">
      <h2>Education</h2>
      <ol ref={timeline} className={visible ? "academic enter" : "academic"}>
        <li className="school">
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M2 9l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v7" />
          </svg>
          <div className="term">
            <time dateTime="2022-11">Nov 2022</time> –{" "}
            <time dateTime="2026-06">Jun 2026</time>
          </div>
          <h3>Bachelor of Engineering in Computer Science & Design</h3>
          <p>New Horizon Institute of Technology and Management</p>
          <ul>
            <li>Artificial intelligence</li>
            <li>Problem solving</li>
          </ul>
        </li>
        <li className="school">
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <rect x="3" y="4" width="18" height="13" rx="2" />
            <path d="m10 8-3 2.5 3 2.5m4-5 3 2.5-3 2.5M12 17v4m-4 0h8" />
          </svg>
          <div className="term">
            <time dateTime="2019-08">Aug 2019</time> –{" "}
            <time dateTime="2022-06">Jun 2022</time>
          </div>
          <h3>Diploma in Computer Engineering</h3>
          <p>Dr. Babasaheb Ambedkar Technological University</p>
          <ul>
            <li>PHP</li>
            <li>Front-end development</li>
          </ul>
        </li>
      </ol>
    </section>
  );
}
function Tools({ children }) {
  return (
    <p>
      {children.split(", ").map((text, i) => (
        <React.Fragment key={text}>
          {i > 0 ? ", " : ""}
          <button
            type="button"
            className="glossary"
            data-hint={glossary[text] || text}
            aria-label={"Explain " + text}
          >
            {text}
          </button>
        </React.Fragment>
      ))}
    </p>
  );
}
export function Skills() {
  return (
    <section className="wrap split" id="skills">
      <h2>Technical skills</h2>
      <div className="skills">
        <div>
          <h3>Cloud infrastructure</h3>
          <Tools>
            AWS EC2, VPC, S3, RDS, Lambda, Route 53, CloudFront, Elastic Load
            Balancing, Auto Scaling
          </Tools>
        </div>
        <div>
          <h3>Infrastructure as code &amp; delivery</h3>
          <Tools>
            Terraform, CloudFormation, Jenkins, GitHub Actions, Docker,
            Kubernetes
          </Tools>
        </div>
        <div>
          <h3>Security &amp; monitoring</h3>
          <Tools>
            IAM, Secrets Manager, CloudWatch, security groups, AWS Certificate
            Manager
          </Tools>
        </div>
        <div>
          <h3>Systems &amp; scripting</h3>
          <Tools>Linux, NGINX, Python, Bash, DNS, HTTP, HTTPS, SSH</Tools>
        </div>
      </div>
    </section>
  );
}
export function Experience() {
  return (
    <div className="tint">
      <section className="wrap split" id="experience">
        <h2>Experience</h2>
        <div className="history">
          <article>
            <div className="meta">
              Genie Us Tech · Bengaluru · From August 2024
            </div>
            <h3>AWS Cloud &amp; DevOps Intern</h3>
            <p>
              I used Terraform and CloudFormation to keep AWS environments
              reproducible. I built Jenkins pipelines to test and deploy
              containerized applications with Docker and Kubernetes.
            </p>
            <p>
              I also wrote least-privilege IAM policies and used CloudWatch to
              investigate application health and resource costs.
            </p>
          </article>
          <article>
            <div className="meta">Forage · January 2025</div>
            <h3>AWS APAC Solutions Architecture</h3>
            <p>
              In this virtual job simulation, I designed an Elastic Beanstalk
              hosting plan for a growing application and explained how each
              choice affected latency, availability and cost.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
