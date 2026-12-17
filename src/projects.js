export const projects = [
  {
    title: "ResilioOps",
    month: "2026-12",
    image: "scale",
    summary:
      "Want a walkthrough of ResilioOps? Get in touch to discuss the project with me.",
    tags: [],
    tools: [],
    topics: [],
    links: [
      [
        "Request a walkthrough",
        "mailto:ypkapure74@gmail.com?subject=ResilioOps%20walkthrough",
      ],
    ],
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
    tools: ["IAM", "AWS CLI", "OIDC"],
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
        "I configured an IAM deployment role and GitLab CI/CD variables. The deployment job uses OpenID Connect (OIDC) to authenticate with AWS and assume the role.",
      ],
      [
        "Delivery",
        "I used the AWS CLI to upload the build files to Amazon S3. CloudFront serves the portfolio from edge locations close to visitors.",
      ],
    ],
  },
];
