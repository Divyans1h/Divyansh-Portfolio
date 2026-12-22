const base = import.meta.env.BASE_URL;

export type Project = {
  id: string;
  number: string;
  title: string;
  flagship?: boolean;
  tags: string[];
  summary: string;
  problem: string;
  implementation: string;
  stack: string[];
  contributions: string[];
  /** Real screenshot/diagram from the repo, when one exists. */
  image?: { src: string; alt: string };
  /** Key of an SVG diagram in data/diagrams.ts used when there is no image. */
  diagram?: string;
  /** Leave undefined and the button is simply not rendered. */
  repo?: string;
  docs?: string;
  demo?: string;
  note?: string;
};

const repo = (name: string) => `https://github.com/Divyans1h/${name}`;

export const projects: Project[] = [
  {
    id: "eks",
    number: "01",
    title: "Cloud-Native E-Commerce Microservices on Amazon EKS",
    flagship: true,
    tags: ["Kubernetes", "Terraform", "CI/CD", "GitOps", "Observability"],
    summary:
      "Cloud Cart: an e-commerce platform split into a main storefront, 18 category frontends and a Flask API, delivered to Amazon EKS through a Git-driven pipeline.",
    problem:
      "Deploying many small services by hand is slow and error-prone. The goal was an end-to-end flow where infrastructure is code, every commit builds traceable images, and the cluster converges to what Git says.",
    implementation:
      "Terraform provisions the VPC, EKS cluster, managed node group, admin EC2 and RDS. GitHub Actions builds each service and pushes it to Amazon ECR, then updates the image tag in the manifests. Argo CD syncs those manifests to the cluster, with NGINX Ingress routing traffic to the services.",
    stack: [
      "AWS EKS",
      "Terraform",
      "GitHub Actions",
      "Amazon ECR",
      "Argo CD",
      "NGINX Ingress",
      "Amazon RDS (MySQL)",
      "Flask + Gunicorn",
      "Prometheus",
      "Grafana",
      "EFK Stack",
    ],
    contributions: [
      "Provisioned the VPC, EKS cluster, node group, admin EC2 and RDS with Terraform.",
      "Wrote a GitHub Actions workflow that builds and pushes 19 frontend images plus the backend to ECR, tagged by commit SHA.",
      "Automated manifest updates so each build writes its image tag back to Git, with a [skip ci] guard against loops.",
      "Deployed the microservices to EKS and implemented GitOps with Argo CD applications.",
      "Exposed services through NGINX Ingress and connected the Flask backend to Amazon RDS.",
      "Set up centralized logging (EFK) and metrics dashboards (Prometheus and Grafana).",
    ],
    image: {
      src: `${base}images/eks-architecture.webp`,
      alt: "Cloud Cart architecture diagram showing a VPC with public and private subnets, an EKS cluster with microservices, Argo CD, EFK logging, RDS MySQL and Terraform.",
    },
    repo: repo("kubernetes-DIVYANSH-ecommerce-microservices-app"),
    docs: `${repo("kubernetes-DIVYANSH-ecommerce-microservices-app")}#readme`,
  },
  {
    id: "ha",
    number: "02",
    title: "High Availability Three-Tier AWS Architecture",
    tags: ["Networking", "High Availability"],
    summary:
      "A fault-tolerant three-tier design: load-balanced, auto-scaled application servers with a Multi-AZ database.",
    problem:
      "A single server and a single database are single points of failure. The goal was an architecture that keeps serving traffic when an instance or an Availability Zone has problems.",
    implementation:
      "Internet traffic enters an Application Load Balancer and is spread across EC2 instances in an Auto Scaling group over two Availability Zones. Data sits in RDS Multi-AZ with a standby for automatic failover. CloudWatch tracks health and drives scaling.",
    stack: ["VPC", "Public/Private Subnets", "Internet Gateway", "NAT Gateway", "ALB", "EC2 Auto Scaling", "RDS Multi-AZ", "Security Groups", "IAM Roles", "CloudWatch"],
    contributions: [
      "Designed the custom VPC with public and private subnets across two Availability Zones.",
      "Configured load balancing with health checks and an Auto Scaling group with scaling policies.",
      "Implemented database redundancy with RDS Multi-AZ.",
      "Secured access with Security Groups and IAM roles using least privilege.",
      "Configured CloudWatch monitoring and dashboards.",
    ],
    diagram: "ha",
    note: "Hands-on lab project. No public repository for this one.",
  },
  {
    id: "author-books",
    number: "03",
    title: "Three-Tier Author & Books Application",
    tags: ["Networking", "High Availability", "Observability"],
    summary:
      "A React, Node.js and MariaDB application deployed across public and private subnets with an internet-facing load balancer and Dynatrace monitoring.",
    problem:
      "A full-stack app needs a clean separation between web, application and data layers so that only the load balancer is exposed to the internet.",
    implementation:
      "A VPC with two public and two private subnets, an Internet Gateway and a NAT Gateway. The React build is served by Nginx on the frontend EC2, which reverse-proxies /api to the Node.js and Express backend (kept alive by PM2). The backend talks to a private RDS MariaDB. Dynatrace OneAgent monitors both servers.",
    stack: ["AWS VPC", "EC2", "ALB + Target Group", "RDS MariaDB", "React", "Node.js + Express", "Nginx", "PM2", "Bastion Host", "Dynatrace"],
    contributions: [
      "Built the VPC with route tables for public (Internet Gateway) and private (NAT Gateway) traffic.",
      "Deployed the frontend and backend on private EC2 instances behind an internet-facing Application Load Balancer.",
      "Configured Nginx as a reverse proxy and PM2 as the Node.js process manager.",
      "Connected the backend to a private RDS MariaDB and loaded the schema.",
      "Installed Dynatrace OneAgent on both servers for infrastructure monitoring and log collection.",
    ],
    image: {
      src: `${base}images/author-books-architecture.webp`,
      alt: "Architecture diagram: users, internet-facing load balancer, React and Nginx frontend EC2, Node.js and PM2 backend EC2, NAT gateway and a private Amazon RDS database inside a VPC.",
    },
    repo: repo("3-tier-Author-book"),
    docs: `${repo("3-tier-Author-book")}#readme`,
  },
  {
    id: "otp",
    number: "04",
    title: "OTP Authentication Application on AWS",
    tags: ["Networking", "Troubleshooting"],
    summary:
      "An e-commerce style sign-up flow that verifies users with a one-time code emailed through Amazon SES.",
    problem:
      "Accounts should only be activated after the user proves they own the email address, and the stack must follow AWS security practice: private servers, no stored keys, a private database.",
    implementation:
      "Frontend and backend EC2 instances sit in private subnets behind an Application Load Balancer, with a bastion host for admin access. Nginx proxies /api to a Flask backend run as a systemd service. The backend sends the OTP through Amazon SES using an IAM role, and stores users in a private RDS MySQL database.",
    stack: ["AWS VPC", "EC2", "ALB", "RDS MySQL", "Amazon SES", "IAM Role", "Nginx", "Python Flask", "systemd", "Bastion Host"],
    contributions: [
      "Built the VPC (2 public and 2 private subnets, NAT Gateway) and launched the servers in private subnets.",
      "Configured the Nginx reverse proxy and ran the Flask backend as a systemd service with automatic restarts.",
      "Integrated Amazon SES for OTP emails and attached an IAM role to the backend instance instead of storing access keys.",
      "Kept RDS private, allowing port 3306 only from the backend security group.",
      "Tested RDS connectivity and diagnosed service issues on the Linux servers.",
    ],
    image: {
      src: `${base}images/otp-architecture.webp`,
      alt: "Project infrastructure diagram: a user reaches a load balancer, then a private frontend EC2 running Nginx as a reverse proxy, a private backend EC2, and an RDS database inside a VPC.",
    },
    repo: repo("aws-project-opt-authentication"),
    docs: `${repo("aws-project-opt-authentication")}#readme`,
  },
];

export const projectFilters = ["All", "Kubernetes", "Terraform", "CI/CD", "Networking", "High Availability", "Observability"];
