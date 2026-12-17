<div align="center">

# 🚀 Yash Kapure | From Code to Cloud

### AWS Cloud & DevOps Engineer

**Build. Automate. Deploy. Monitor. Repeat.**

An interactive DevOps portfolio that brings the software delivery lifecycle to life through animations, cloud infrastructure visualizations, and an AI-powered assistant.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E)
![AWS](https://img.shields.io/badge/AWS-232F3E?style=for-the-badge&logo=amazonwebservices&logoColor=FF9900)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Kubernetes](https://img.shields.io/badge/Kubernetes-326CE5?style=for-the-badge&logo=kubernetes&logoColor=white)

[🌐 Portfolio](https://yashkapure.lives-in-the.cloud/) •
[📄 Resume](public/Yash-Kapure-Resume.pdf) •
[💼 LinkedIn](https://www.linkedin.com/in/yash-kapure-aws-devops-developer) •
[📝 Blog](https://medium.com/@ypkapure74) •
[📧 Contact](mailto:ypkapure74@gmail.com)

</div>

---

## 👋 About Me

Hey there! I'm **Yash Kapure**, an AWS Cloud & DevOps Engineer based in Mumbai, India.

I build cloud infrastructure, automate software delivery pipelines, and focus on keeping applications reliable after deployment.

I'm passionate about solving infrastructure challenges, simplifying complex workflows, and exploring how automation and artificial intelligence can improve modern DevOps practices.

This portfolio is my way of turning those engineering concepts into an interactive experience that anyone can explore.

> Every successful deployment has a story. This portfolio lets you experience mine, from the first line of code to a healthy production application.

---

## 💡 The Idea Behind This Portfolio

What happens after a developer pushes their code?

How does an application reach production?

How do we know whether the deployed application is healthy?

I designed this portfolio to answer these questions through interactive visual storytelling.

Visitors can watch a CI/CD pipeline execute, explore AWS infrastructure being constructed, simulate deployment failures, interact with an AI guide, and experience the journey of software delivery.

---

## ✨ Key Features

### 🏭 Interactive CI/CD Pipeline

Experience the complete software delivery lifecycle through an animated conveyor belt.

<p align="center">
  <img src="public/code.svg" width="14%" alt="Code">
  <img src="public/build.svg" width="14%" alt="Build">
  <img src="public/test.svg" width="14%" alt="Test">
  <img src="public/package.svg" width="14%" alt="Package">
  <img src="public/deploy.svg" width="14%" alt="Deploy">
  <img src="public/deliver.svg" width="14%" alt="Delivery">
</p>

```mermaid
flowchart TD
    A[💻 Code] --> B[⚙️ Build]
    B --> C[🧪 Test]
    C -->|Passed| D[🐳 Docker Image]
    C -->|Failed| E[❌ Pipeline Stopped]
    E --> F[🔧 Fix and Rerun]
    F --> A
    D --> G[☸️ Kubernetes Deployment]
    G --> H[❤️ Health Check]
    H --> I[✅ 200 OK — Application Live]
```

| Stage | Technology | Visualization |
|-------|------------|---------------|
| 💻 Code | GitHub | Writing and committing source code |
| ⚙️ Build | Jenkins | Building a Python application package |
| 🧪 Test | Pytest | Executing automated tests |
| 🐳 Package | Docker | Creating a Docker image |
| ☸️ Deploy | Kubernetes | Deploying a containerized application |
| 🚀 Delivery | AWS | Validating application health and going live |

#### Pipeline capabilities

- Animated conveyor belt with stage-specific transformations
- Interactive pipeline execution logs
- Pause and resume functionality
- Test failure simulation
- Failed pipeline recovery
- Successful deployment animation
- AI-assisted pipeline explanations

Try simulating a failed test and watch how the pipeline prevents an unsuccessful release from reaching production.

---

### ☁️ Interactive AWS Infrastructure

Ever wondered what building cloud infrastructure would look like in the physical world?

Explore an animated construction site where five workers assemble an AWS application architecture, one floor at a time.

Each component represents a different cloud service.

| AWS Service | Responsibility |
|-------------|----------------|
| Amazon S3 | Object and static asset storage |
| Amazon EC2 | Application compute resources |
| Amazon RDS | Managed relational databases |
| Application Load Balancer | Incoming traffic distribution |

Select individual floors to understand how each AWS service contributes to the application.

Once construction is complete, the application undergoes a simulated health check.

#### ✅ Healthy Application

```http
GET /health HTTP/1.1
```

```http
HTTP/1.1 200 OK
```

#### ❌ Unhealthy Application

```http
HTTP/1.1 503 Service Unavailable
```

Visitors can simulate application failures, restore the service, and perform another health check.

This demonstrates the importance of application availability, monitoring, and recovery in production environments.

---

### 🤖 Meet Pixel — Your AI DevOps Companion

Pixel is an interactive AI guide designed to make exploring my portfolio more engaging and informative.

#### What can Pixel do?

- 👀 Follow your mouse cursor with animated eye movements
- 🧠 Explain DevOps terminology
- 💬 Answer questions about my projects and skills
- 🔊 Provide voice-enabled responses
- ⚙️ Explain individual CI/CD pipeline stages
- 🔍 Explain pipeline failures and recovery
- 📱 Support touch-based interactions
- ✨ Provide contextual explanations while exploring

#### Try asking Pixel

- What is Kubernetes?
- What happens when a pipeline fails?
- Explain Yash's AWS projects.
- What is the difference between Docker and Kubernetes?
- How does a health check work?
- How can I contact Yash?

Pixel uses built-in portfolio knowledge and supports optional on-device AI generation where browser capabilities allow it.

---

### 🐳 Docker Dockyard

The footer features an animated Docker-themed shipping experience.

- A Docker whale arrives at the dockyard.
- A crane loads a shipping container carrying my contact details.
- The container is secured onto the ship.
- The Docker whale sails away.

Visitors can pause and replay the animation while accessing my contact information and social profiles.

A small creative tribute to the world of containerization.

---

### 🌦️ Dynamic Seasonal Experience

The portfolio automatically adapts its visual atmosphere throughout the year.

| Season | Visual Effect |
|--------|---------------|
| ❄️ December – February | Snowfall |
| 🍁 March – May | Falling leaves |
| 🌧️ June – September | Rainfall |
| 🍂 October – November | Autumn leaves |

Additional visual features include

- 🌙 Dark mode
- ☀️ Light mode
- 🎨 Dynamic theme switching
- 💾 Persistent theme preferences
- 📱 Responsive layouts
- ♿ Reduced-motion support

---

## 🚀 Featured Projects

### 🛡️ 01. ResilioOps

#### Highly Available AWS Infrastructure with Monitoring & Automated Self-Healing

📅 December 2026

A cloud infrastructure project focused on application reliability, secure networking, automated testing and operational resilience.

- Deployed a Python Flask application on Amazon EC2 using Gunicorn and Nginx.
- Configured an Application Load Balancer with healthy targets and HTTP 200 responses.
- Designed a custom VPC spanning two AWS Availability Zones.
- Implemented IAM roles and AWS Systems Manager for keyless instance administration.
- Automated four passing CI tests using GitHub Actions.
- Integrated Prometheus client metrics for application monitoring.
- Configured persistent Linux services using systemd.
- Restricted public access to the `/metrics` endpoint while preserving application health checks.

| Validation | Result |
|---|---|
| Application Health | ✅ HTTP 200 OK |
| Load Balancer Target | ✅ Healthy |
| CI Tests | ✅ 4/4 Passed |
| Public Metrics Access | 🔒 HTTP 403 Forbidden |
| Availability Zones | 2 |

**Tech Stack**

`AWS` `EC2` `VPC` `ALB` `IAM` `SSM` `Python`
`Flask` `Gunicorn` `Nginx` `GitHub Actions`
`Prometheus` `Linux`

[![Repository](https://img.shields.io/badge/View_Repository-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/yashkapure-25/ResilioOps)


### 🔄 02. GitLab CI/CD Pipeline — AWS Portfolio Deployment

**November 2026**

Built an automated CI/CD workflow to deploy a React-based portfolio application to AWS.

#### Highlights

- Automated deployments using GitLab CI/CD
- React and Vite production builds
- Amazon S3 for static website storage
- Amazon CloudFront for content delivery
- IAM deployment roles
- OIDC-based AWS authentication
- AWS CLI integration
- CI/CD environment variable configuration

#### Technologies

`GitLab CI/CD` `AWS S3` `CloudFront` `IAM` `OIDC` `React` `Vite` `AWS CLI`

[🔗 GitLab Repository](https://gitlab.com/yashkapure-25/portfolio-gitlab-cicd)

[🌐 Live Website](https://dgmki5finaku7.cloudfront.net/)

---

### 🏗️ 03. AWS 3-Tier Web Architecture

**October 2025**

Designed and deployed a scalable three-tier web application architecture on AWS.

#### Highlights

- Three-tier application architecture
- Application Load Balancer configuration
- EC2 instance management
- Auto Scaling implementation
- Scalable and reliable cloud infrastructure
- Automated CI/CD using GitHub Actions

#### Technologies

`AWS` `EC2` `S3` `RDS` `VPC` `ALB` `Auto Scaling` `GitHub Actions`

[🔗 GitHub Repository](https://github.com/yashkapure-25/aws-3-tier-web-architecture)

---

## 🛠️ Technology Stack

### Frontend

| Technology | Purpose |
|------------|---------|
| React 19 | Component-based user interface |
| Vite 7 | Development server and production builds |
| JavaScript ES6+ | Application logic and interactivity |
| HTML5 | Semantic page structure |
| CSS3 | Styling, themes, animations and responsiveness |
| SVG | Custom illustrations and visual components |

### AI and Interactivity

| Technology | Purpose |
|------------|---------|
| Web Speech API | Voice-enabled responses |
| WebLLM | Optional browser-based AI inference |
| Transformers.js | Optional local model execution |
| WebGPU | Hardware-accelerated inference where supported |
| requestAnimationFrame | Animation synchronization |
| Local Storage | Theme preference persistence |

### Testing

| Technology | Purpose |
|------------|---------|
| Node.js Test Runner | Automated integration testing |
| jsdom | Browser environment simulation |
| Vite | Production build verification |

### DevOps Concepts Demonstrated

![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)
![GitLab](https://img.shields.io/badge/GitLab-FC6D26?style=flat-square&logo=gitlab&logoColor=white)
![Jenkins](https://img.shields.io/badge/Jenkins-D24939?style=flat-square&logo=jenkins&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![Kubernetes](https://img.shields.io/badge/Kubernetes-326CE5?style=flat-square&logo=kubernetes&logoColor=white)
![AWS](https://img.shields.io/badge/AWS-232F3E?style=flat-square&logo=amazonwebservices&logoColor=FF9900)
![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)

---

## 📂 Project Structure

```text
portfolio/
├── public/
│   ├── fonts/
│   ├── code.svg
│   ├── build.svg
│   ├── test.svg
│   ├── package.svg
│   ├── deploy.svg
│   ├── deliver.svg
│   ├── local-model.js
│   └── Yash-Kapure-Resume.pdf
│
├── src/
│   ├── main.jsx
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── Pipeline.jsx
│   ├── pipelineEngine.js
│   ├── Construction.jsx
│   ├── Dockyard.jsx
│   ├── Footer.jsx
│   ├── Projects.jsx
│   ├── projects.js
│   ├── Sections.jsx
│   ├── Weather.jsx
│   ├── guide.js
│   ├── glossary.js
│   ├── tour.js
│   ├── aws.jsx
│   ├── aws.css
│   ├── construction.css
│   └── dockyard.css
│
├── test/
│   ├── portfolio.test.js
│   └── aws.test.js
│
├── index.html
├── aws.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── README.md
```

---

## ⚡ Getting Started

Follow these steps to run the portfolio locally.

### Prerequisites

- Node.js 24 recommended
- npm
- Git
- Modern web browser

### 1. Clone the repository

Replace `YOUR-REPOSITORY-NAME` with the actual repository name.

```bash
git clone https://github.com/yashkapure-25/YOUR-REPOSITORY-NAME.git
```

### 2. Navigate to the project directory

```bash
cd YOUR-REPOSITORY-NAME
```

### 3. Install dependencies

```bash
npm ci
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal, typically

```text
http://localhost:5173
```

### 5. Run automated tests

```bash
npm test
```

### 6. Generate a production build

```bash
npm run build
```

### 7. Preview the production build

```bash
npm run preview
```

---

## 🧪 Available Scripts

| Command | Description |
|---------|-------------|
| `npm ci` | Install locked dependencies |
| `npm run dev` | Start the development server |
| `npm test` | Build and execute automated tests |
| `npm run build` | Generate production-ready files |
| `npm run preview` | Preview the production build |

---

## 🌐 Recommended Deployment Architecture

The portfolio is designed for static hosting and can be deployed using AWS S3 and CloudFront with an automated GitLab CI/CD pipeline.

```mermaid
flowchart TD
    A[Developer] --> B[GitLab Repository]
    B --> C[GitLab CI/CD]
    C --> D[Install Dependencies]
    D --> E[Build and Test]
    E -->|Success| F[Authenticate using OIDC]
    E -->|Failure| G[Stop Deployment]
    F --> H[Amazon S3]
    H --> I[Amazon CloudFront]
    I --> J[HTTPS Website]
    J --> K[End Users]
```

### Recommended AWS Services

| Service | Purpose |
|---------|---------|
| Amazon S3 | Static website storage |
| Amazon CloudFront | Global content delivery |
| AWS Certificate Manager | HTTPS certificates |
| AWS IAM | Access management |
| Route 53 or external DNS | Custom domain management |
| GitLab CI/CD | Automated deployments |
| Terraform | Infrastructure as Code |

The production build generates a `dist/` directory containing the deployable website.

Publish the contents of this directory while preserving both `index.html` and `aws.html`, along with all supporting assets.

The architecture above is a recommended deployment design. Terraform configuration and GitLab deployment automation can be added separately.

---

## 🔍 Testing and Quality Assurance

The portfolio includes automated integration tests covering

- Navigation and section accessibility
- Project cards and dialogs
- Theme switching
- Reduced-motion preferences
- Pixel interactions
- Voice controls
- CI/CD pipeline execution
- Pipeline failure and recovery
- AWS infrastructure construction
- Application health checks
- Contact functionality

Run the complete test suite using

```bash
npm test
```

Visual animations, actual speech output, and optional AI model loading should also be verified in a supported browser.

---

## 📱 Responsive Design

The portfolio is designed to support

- 🖥️ Desktop
- 💻 Laptop
- 📱 Mobile
- 📲 Tablet

Interactive elements support mouse, touch, and keyboard interactions.

---

## 🔐 Privacy and Security

- No AWS credentials are required to explore the portfolio.
- No API keys are required for the core experience.
- Theme preferences are stored locally.
- Optional AI models can run directly inside supported browsers.
- External model downloads may be required for advanced AI functionality.

> **Note**
>
> The interactive CI/CD pipeline and AWS infrastructure demonstrations are educational browser-based simulations. They do not provision real AWS resources or execute actual production deployments.

---

## 🎯 Future Enhancements

- [ ] Infrastructure provisioning with Terraform
- [ ] Automated GitLab CI/CD deployment
- [ ] Dockerized portfolio deployment
- [ ] Kubernetes deployment manifests
- [ ] Prometheus and Grafana integration
- [ ] Real-time deployment status dashboard
- [ ] Automated security scanning
- [ ] GitOps workflow using Argo CD
- [ ] Interactive DevOps terminal
- [ ] Advanced AI-powered portfolio assistance
- [ ] Additional cloud architecture simulations

---

## 🎓 Education

### New Horizon Institute of Technology and Management

**Bachelor of Engineering — Computer Science and Design**

November 2022 – June 2026

### Dr. Babasaheb Ambedkar Technological University

**Diploma in Computer Engineering**

August 2019 – June 2022

---

## 🤝 Let's Connect

I'm always interested in discussing cloud infrastructure, DevOps engineering, automation, AI-powered operations, and exciting engineering opportunities.

<div align="center">

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/yashkapure-25)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/yash-kapure-aws-devops-developer)
[![Medium](https://img.shields.io/badge/Medium-12100E?style=for-the-badge&logo=medium&logoColor=white)](https://medium.com/@ypkapure74)
[![Gmail](https://img.shields.io/badge/Gmail-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:ypkapure74@gmail.com)

</div>

---

## ⭐ Support

If you enjoyed exploring this portfolio or found inspiration for your own project, consider giving this repository a star!

Feedback, suggestions, and creative ideas are always welcome.

---

<div align="center">

### 💙 Designed & Developed by Yash Kapure

**Built with React. Inspired by DevOps. Driven by curiosity.**

🐳 Containerized ideas. ☸️ Orchestrated experiences. ☁️ Cloud-native ambitions.

---

```bash
$ git add .
$ git commit -m "Turning ideas into infrastructure"
$ git push origin main

✔ Build successful
✔ Tests passed
✔ Deployment successful
✔ Health check passed

HTTP/1.1 200 OK

🚀 Ready for the next challenge!
```

**From Code to Cloud — One Deployment at a Time.**

</div>
