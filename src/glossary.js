export const stages = [
  "GitHub records a code change. Pushing it to the main branch starts this pipeline.",
  "Jenkins builds a Python wheel, an installable file that carries the change to testing.",
  "pytest checks the build. A failed health check stops the belt before packaging.",
  "The dolphin carries containers. Docker packs the tested app and its runtime into one image.",
  "The helm represents Kubernetes. It gradually replaces old pods with healthy new ones.",
  "A request through the AWS load balancer checks that visitors can reach the new version.",
];
export const glossary = {
  "AWS EC2":
    "EC2 provides virtual servers on AWS. Yash uses them to run application code.",
  VPC: "A virtual private cloud gives AWS resources their own network and routing rules.",
  S3: "S3 stores files as objects. It holds the frontend assets in Yash’s three-tier application.",
  RDS: "RDS runs a managed relational database. Yash used it for MySQL.",
  Lambda:
    "AWS Lambda runs code in response to events without requiring you to manage servers.",
  "Route 53":
    "Route 53 is an AWS DNS service that directs domain names to applications.",
  CloudFront:
    "CloudFront caches files at locations near visitors to reduce load times.",
  "Elastic Load Balancing":
    "A load balancer sends requests to healthy servers and shares traffic among them.",
  "Auto Scaling": "Auto Scaling changes the number of servers to match demand.",
  Terraform:
    "Terraform defines infrastructure in files so teams can review and repeat changes.",
  CloudFormation:
    "CloudFormation creates and updates AWS resources together from a template.",
  Jenkins: stages[1],
  "GitHub Actions":
    "GitHub Actions runs automated workflows. Yash used it to deploy his three-tier app.",
  Docker:
    "Docker bundles an app and its dependencies into a portable container image.",
  Kubernetes:
    "Kubernetes schedules containers, checks their health and rolls out new versions.",
  IAM: "Identity and Access Management controls who can perform which actions on AWS.",
  "Secrets Manager":
    "AWS Secrets Manager stores credentials outside application code.",
  CloudWatch:
    "CloudWatch collects logs and metrics that help teams spot problems after a release.",
  "security groups":
    "AWS security groups control which network connections resources can accept or initiate.",
  "AWS Certificate Manager":
    "Certificate Manager handles TLS certificates for encrypted connections.",
  Linux:
    "Linux is the operating system behind many cloud servers and container environments.",
  NGINX:
    "NGINX serves web content and forwards requests to application servers.",
  Python:
    "Python is used for applications and automation. The conveyor builds a Python package.",
  Bash: "Bash lets engineers automate shell commands in scripts.",
  DNS: "DNS helps browsers find the network address behind a name like a website domain.",
  HTTP: "HTTP defines how a client requests a resource and how a server responds.",
  HTTPS:
    "HTTPS encrypts the connection between a visitor’s browser and a web server.",
  SSH: "SSH provides an encrypted way to connect to a remote server.",
  "Elastic IP":
    "An Elastic IP is a fixed public IPv4 address you can assign to an AWS resource.",
};
glossary.EC2 = glossary["AWS EC2"];
glossary.ELB = glossary["Elastic Load Balancing"];
glossary["Security groups"] = glossary["security groups"];
