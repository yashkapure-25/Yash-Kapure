export const projects = [
  {
    title: "ResilioOps",
    month: "2026-12",
    image: "scale",
    summary: "A highly available AWS application with monitoring, secure access and automated checks.",
    tags: ["AWS", "Flask", "GitHub Actions", "Prometheus"],
    tools: ["EC2", "VPC", "Application Load Balancer", "IAM", "Systems Manager", "Gunicorn", "NGINX", "Linux"],
    topics: [
      ["Cloud infrastructure", "Deployed a Flask application on EC2 behind an Application Load Balancer in a custom VPC spanning two Availability Zones. Health checks returned HTTP 200 and the load balancer target was healthy."],
      ["Security and operations", "Used security groups, IAM roles and AWS Systems Manager for keyless administration. Gunicorn and NGINX ran as persistent systemd services. NGINX restricted public access to metrics with HTTP 403 while health checks remained available."],
      ["Automated checks", "GitHub Actions ran four passing tests for Flask endpoints and Prometheus metrics."]
    ],
    links: [["GitHub repository", "https://github.com/yashkapure-25/ResilioOps"]]
  },
  {
    title: "IntelliBug",
    month: "2026-04",
    image: "orbit",
    summary: "A cloud-native AI platform for bug prioritization and workload-aware developer assignment.",
    tags: ["Gemini API", "Supabase", "Firebase", "NLP"],
    tools: ["Multi-tenant architecture"],
    topics: [
      ["Automated triage", "IntelliBug analyzes bug reports for severity, technical domain and estimated resolution time, then assigns developers based on skills and workload."],
      ["Research findings", "Trials across two organizations classified 26 of 29 bug reports correctly. Processing cycles completed in under 16 seconds."],
      ["Data and control", "The middleware works with existing databases, isolates tenants and allows managers to override assignments."]
    ],
    links: [["Read the published paper (PDF)", "/IJEDR2602360.pdf"]]
  },
  {
    title: "AWS 3-Tier Web Architecture",
    month: "2025-10",
    links: [
      [
        "GitHub repository",
        "https://github.com/yashkapure-25/aws-3-tier-web-architecture",
      ],
    ],
    image: "layers",
    summary:
      "I deployed a three-tier application on AWS, configured an Application Load Balancer and Auto Scaling, and automated releases with GitHub Actions.",
    tags: ["S3", "EC2", "RDS", "GitHub Actions"],
    tools: [
      "VPC",
      "NGINX",
      "Auto Scaling",
      "ELB",
      "IAM",
      "CloudWatch",
      "Secrets Manager",
    ],
    topics: [
      [
        "Request flow",
        "I hosted the static frontend on S3. A load balancer directed application traffic to EC2 instances running NGINX in private subnets. The application stored its data in a MySQL database on Amazon RDS.",
      ],
      [
        "Handling variable traffic",
        "I paired an Application Load Balancer with EC2 Auto Scaling. This let the application tier add capacity as demand rose without changing the frontend or database.",
      ],
      [
        "Releases and operations",
        "I automated deployments with GitHub Actions, managed credentials with Secrets Manager and used IAM to control access. CloudWatch helped me monitor the application and its infrastructure.",
      ],
    ],
  },
  {
    title: "GitLab CI/CD Pipeline – AWS Portfolio Deployment",
    month: "2026-11",
    image: "cdn",
    summary:
      "I built a GitLab pipeline that packages a React portfolio with Vite, uploads the production files to S3 and serves them through CloudFront.",
    tags: ["GitLab CI/CD", "React", "Vite", "S3", "CloudFront"],
    tools: ["IAM", "AWS CLI"],
    links: [
      [
        "GitLab repository",
        "https://gitlab.com/yashkapure-25/portfolio-gitlab-cicd",
      ],
      ["Live website", "https://dgmki5finaku7.cloudfront.net/"],
    ],
    topics: [
      [
        "Build",
        "I configured GitLab CI/CD to run the Vite production build for my React portfolio. The output is a set of static files ready for deployment.",
      ],
      [
        "Deployment permissions",
        "I configured an IAM deployment role and GitLab CI/CD variables.",
      ],
      [
        "Delivery",
        "I used the AWS CLI to upload the build files to Amazon S3. CloudFront serves the portfolio from edge locations close to visitors.",
      ],
    ],
  },
];
