import React, { useState, useRef, useEffect } from "react";
import { glossary } from "./glossary";

// ==========================================
// ABOUT SECTION
// ==========================================

export function About() {
  return (
    <section className="wrap split" id="about">
      <h2>About me</h2>

      <div className="bio">
        <p>
          I'm Yash Pramod Kapure, an AWS Cloud and DevOps Engineer
          based in Mumbai, India, and an incoming Master's student
          in Computer Science at Keele University, United Kingdom.
        </p>

        <p>
          My background in full-stack development shapes how I
          approach cloud infrastructure. I enjoy understanding
          how applications work, from the first browser request
          to the underlying infrastructure that powers them.
        </p>

        <p>
          I started by deploying Python and Django applications
          on AWS. Today, I focus on infrastructure automation,
          CI/CD pipelines, container orchestration, monitoring
          and building reliable cloud environments.
        </p>
      </div>
    </section>
  );
}

// ==========================================
// EDUCATION SECTION
// ==========================================

export function Education() {
  const timeline = useRef(null);

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.IntersectionObserver) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
      }
    );

    if (timeline.current) {
      observer.observe(timeline.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="wrap split" id="education">
      <h2>Education</h2>

      <ol
        ref={timeline}
        className={visible ? "academic enter" : "academic"}
      >
        {/* MASTER'S DEGREE */}

        <li
          className="school"
          style={{ animationDelay: "0s" }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
          >
            <path d="M2 9l10-5 10 5-10 5z" />

            <path d="M6 11v6q6 5 12 0v-6" />

            <path d="M22 9v7" />

            <path d="M20 18h4" />
          </svg>

          <div className="term">
            <time dateTime="2027-01">
              January 2027
            </time>
            {" · "}
            Incoming
          </div>

          <h3>
            Master of Science (MSc) in Computer Science
          </h3>

          <p>
            Keele University
          </p>

          <p>
            Staffordshire, United Kingdom
          </p>

          <ul>
            <li>Cloud Technologies</li>
            <li>Data Management</li>
            <li>Web Development</li>
            <li>Computational Problem Solving</li>
          </ul>
        </li>

        {/* BACHELOR'S DEGREE */}

        <li
          className="school"
          style={{ animationDelay: "0.3s" }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
          >
            <path d="M2 9l10-5 10 5-10 5z" />

            <path d="M6 11v6q6 5 12 0v-6" />

            <path d="M22 9v7" />
          </svg>

          <div className="term">
            <time dateTime="2022-11">
              November 2022
            </time>
            {" – "}
            <time dateTime="2026-06">
              June 2026
            </time>
          </div>

          <h3>
            Bachelor of Engineering (BE) in Computer
            Science and Design
          </h3>

          <p>
            New Horizon Institute of Technology and Management
          </p>

          <p>
            University of Mumbai · Thane, Maharashtra, India
          </p>

          <ul>
            <li>Software Development</li>
            <li>Data Structures and Algorithms</li>
            <li>Artificial Intelligence</li>
            <li>UI/UX Design</li>
            <li>Human-Computer Interaction</li>
          </ul>
        </li>

        {/* DIPLOMA */}

        <li
          className="school"
          style={{ animationDelay: "0.6s" }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
          >
            <rect
              x="3"
              y="4"
              width="18"
              height="13"
              rx="2"
            />

            <path d="m10 8-3 2.5 3 2.5" />

            <path d="m14 8 3 2.5-3 2.5" />

            <path d="M12 17v4m-4 0h8" />
          </svg>

          <div className="term">
            <time dateTime="2019-08">
              August 2019
            </time>
            {" – "}
            <time dateTime="2022-06">
              June 2022
            </time>
          </div>

          <h3>
            Diploma in Computer Engineering
          </h3>

          <p>
            Dr. Babasaheb Ambedkar Technological University
          </p>

          <p>
            Lonere, Raigad, Maharashtra, India
          </p>

          <ul>
            <li>Computer Networking</li>
            <li>Operating Systems</li>
            <li>Database Management</li>
            <li>Python</li>
            <li>C and C++</li>
            <li>Java</li>
          </ul>
        </li>
      </ol>
    </section>
  );
}

// ==========================================
// INTERACTIVE TECHNICAL GLOSSARY
// ==========================================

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

// ==========================================
// TECHNICAL SKILLS
// ==========================================

export function Skills() {
  return (
    <section className="wrap split" id="skills">
      <h2>Technical skills</h2>

      <div className="skills">
        <div>
          <h3>Cloud infrastructure</h3>

          <Tools>
            AWS EC2, VPC, S3, RDS, Lambda, Route 53, CloudFront, Elastic Load Balancing, Auto Scaling
          </Tools>
        </div>

        <div>
          <h3>Infrastructure as code &amp; delivery</h3>

          <Tools>
            Terraform, CloudFormation, Jenkins, GitHub Actions, Docker, Kubernetes
          </Tools>
        </div>

        <div>
          <h3>Security &amp; monitoring</h3>

          <Tools>
            IAM, Secrets Manager, CloudWatch, security groups, AWS Certificate Manager
          </Tools>
        </div>

        <div>
          <h3>Systems &amp; scripting</h3>

          <Tools>
            Linux, NGINX, Python, Bash, DNS, HTTP, HTTPS, SSH
          </Tools>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// PROFESSIONAL EXPERIENCE
// ==========================================

export function Experience() {
  return (
    <div className="tint">
      <section
        className="wrap split"
        id="experience"
      >
        <h2>Experience</h2>

        <div className="history">
          <article>
            <div className="meta">
              GenieUS Tech · Bengaluru, India · October 2024 – June 2025
            </div>

            <h3>
              AWS Cloud &amp; DevOps Intern
            </h3>

            <p>
              I provisioned and managed AWS infrastructure
              using Terraform and CloudFormation, including
              EC2 instances, VPCs and S3 buckets.
            </p>

            <p>
              I built CI/CD pipelines using Jenkins and
              GitHub Actions to automate application builds,
              testing and container deployments with Docker
              and Kubernetes.
            </p>

            <p>
              I also implemented least-privilege IAM policies,
              configured CloudWatch dashboards and investigated
              application health, infrastructure performance
              and resource costs.
            </p>
          </article>

          <article>
            <div className="meta">
              Forage · Virtual Experience · January 2025
            </div>

            <h3>
              AWS APAC Solutions Architecture Job Simulation
            </h3>

            <p>
              I designed a scalable AWS hosting architecture
              using Elastic Beanstalk, Auto Scaling and
              Elastic Load Balancing to address application
              latency during traffic spikes.
            </p>

            <p>
              I evaluated infrastructure costs and explained
              architectural decisions, availability and
              performance considerations to non-technical
              stakeholders.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
