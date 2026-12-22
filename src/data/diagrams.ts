const base = import.meta.env.BASE_URL;

export type Tone = "blue" | "cyan" | "purple" | "green" | "amber" | "slate";
export type DNode = { x: number; y: number; w: number; h: number; label: string; sub?: string; tone: Tone; note?: boolean };
export type DGroup = { x: number; y: number; w: number; h: number; label: string; tone: Tone; dashed?: boolean };
export type DEdge = {
  pts: [number, number][];
  dashed?: boolean;
  label?: { x: number; y: number; text: string; anchor?: "start" | "middle" | "end" };
};
export type Diagram = {
  id: string;
  title: string;
  caption: string;
  explain: string;
  w: number;
  h: number;
  groups: DGroup[];
  nodes: DNode[];
  edges: DEdge[];
  original?: { src: string; alt: string; label: string };
};

// All diagrams are drawn from the actual repositories (READMEs, Terraform and workflow files).

export const threeTier: Diagram = {
  id: "three-tier",
  title: "AWS Three-Tier Architecture",
  caption: "Author & Books application: ALB, private frontend and backend servers, private RDS.",
  explain:
    "Only the load balancer faces the internet. The React/Nginx frontend and Node.js backend run in private subnets, and the database is private. A NAT Gateway gives the private servers outbound access, a bastion host provides SSH, and Dynatrace OneAgent monitors both servers.",
  w: 960,
  h: 440,
  groups: [
    { x: 170, y: 20, w: 770, h: 400, label: "VPC · 10.0.0.0/16", tone: "slate" },
    { x: 190, y: 60, w: 730, h: 120, label: "Public subnets (AZ-1 / AZ-2)", tone: "green" },
    { x: 190, y: 200, w: 730, h: 200, label: "Private subnets (AZ-1 / AZ-2)", tone: "purple" },
  ],
  nodes: [
    { x: 20, y: 300, w: 130, h: 60, label: "Users", sub: "Browser", tone: "slate" },
    { x: 20, y: 90, w: 130, h: 60, label: "Internet Gateway", sub: "VPC entry point", tone: "cyan" },
    { x: 215, y: 90, w: 170, h: 60, label: "App Load Balancer", sub: "internet-facing", tone: "blue" },
    { x: 420, y: 90, w: 150, h: 60, label: "Bastion Host", sub: "SSH admin access", tone: "slate" },
    { x: 610, y: 90, w: 150, h: 60, label: "NAT Gateway", sub: "outbound only", tone: "cyan" },
    { x: 215, y: 250, w: 190, h: 76, label: "Frontend EC2", sub: "React build + Nginx\nreverse proxy (/api)", tone: "blue" },
    { x: 440, y: 250, w: 190, h: 76, label: "Backend EC2", sub: "Node.js + Express\nrun by PM2", tone: "blue" },
    { x: 665, y: 250, w: 230, h: 76, label: "Amazon RDS", sub: "MariaDB\nprivate subnet", tone: "purple" },
    { x: 215, y: 345, w: 415, h: 34, label: "Dynatrace OneAgent on both EC2s · metrics & logs", tone: "amber", note: true },
  ],
  edges: [
    { pts: [[85, 300], [85, 150]] },
    { pts: [[150, 120], [215, 120]] },
    { pts: [[300, 150], [300, 250]], label: { x: 310, y: 205, text: "HTTP :80", anchor: "start" } },
    { pts: [[405, 288], [440, 288]], label: { x: 422, y: 277, text: "/api", anchor: "middle" } },
    { pts: [[630, 288], [665, 288]] },
    { pts: [[495, 150], [495, 250]], dashed: true, label: { x: 503, y: 205, text: "SSH", anchor: "start" } },
    { pts: [[605, 250], [605, 190], [685, 190], [685, 150]], dashed: true, label: { x: 645, y: 183, text: "egress", anchor: "middle" } },
  ],
  original: {
    src: `${base}images/author-books-architecture.webp`,
    alt: "Original architecture diagram from the Author and Books repository.",
    label: "Original diagram from the repo",
  },
};

export const eks: Diagram = {
  id: "eks",
  title: "AWS EKS Microservices Architecture",
  caption: "Cloud Cart on Amazon EKS with NGINX Ingress, Argo CD, EFK logging and RDS.",
  explain:
    "Traffic reaches NGINX Ingress inside the EKS cluster and is routed to the main frontend and category frontends. API calls go to the Flask backend, which uses Amazon RDS for MySQL and sends OTP email through Gmail SMTP. Argo CD watches GitHub and syncs the manifests; Terraform provisions the AWS infrastructure.",
  w: 1180,
  h: 520,
  groups: [
    { x: 135, y: 20, w: 855, h: 490, label: "VPC · 10.0.0.0/16 · us-east-1", tone: "slate" },
    { x: 310, y: 100, w: 520, h: 390, label: "Amazon EKS cluster (private worker nodes, t3.medium)", tone: "blue" },
    { x: 330, y: 140, w: 330, h: 330, label: "namespace: microservices", tone: "green" },
  ],
  nodes: [
    { x: 15, y: 236, w: 100, h: 56, label: "Users", sub: "HTTPS", tone: "slate" },
    { x: 150, y: 236, w: 150, h: 56, label: "AWS Load Balancer", sub: "public entry", tone: "cyan" },
    { x: 420, y: 36, w: 170, h: 48, label: "Admin / Bastion EC2", sub: "kubectl access", tone: "slate" },
    { x: 350, y: 236, w: 130, h: 56, label: "NGINX Ingress", sub: "ingress-nginx", tone: "green" },
    { x: 498, y: 170, w: 152, h: 56, label: "Main frontend", sub: "NGINX · proxies /api", tone: "green" },
    { x: 498, y: 250, w: 152, h: 56, label: "Category sites", sub: "18 frontend services", tone: "green" },
    { x: 498, y: 380, w: 152, h: 56, label: "Flask backend", sub: "Gunicorn · :5000", tone: "green" },
    { x: 685, y: 150, w: 140, h: 64, label: "Argo CD", sub: "namespace: argocd", tone: "purple" },
    { x: 685, y: 235, w: 140, h: 64, label: "EFK Stack", sub: "Elasticsearch\nFluent Bit · Kibana", tone: "amber" },
    { x: 685, y: 320, w: 140, h: 64, label: "Metrics", sub: "Prometheus · Grafana", tone: "amber" },
    { x: 850, y: 370, w: 120, h: 56, label: "Amazon RDS", sub: "MySQL", tone: "purple" },
    { x: 1010, y: 150, w: 150, h: 60, label: "GitHub repo", sub: "code + manifests", tone: "slate" },
    { x: 1010, y: 320, w: 150, h: 64, label: "Terraform", sub: "provisions VPC,\nEKS and RDS", tone: "purple" },
    { x: 1010, y: 440, w: 150, h: 56, label: "Gmail SMTP", sub: "OTP emails", tone: "slate" },
  ],
  edges: [
    { pts: [[115, 264], [150, 264]] },
    { pts: [[300, 264], [350, 264]] },
    { pts: [[480, 250], [489, 250], [489, 198], [498, 198]] },
    { pts: [[480, 278], [498, 278]] },
    { pts: [[650, 198], [656, 198], [656, 350], [574, 350], [574, 380]], label: { x: 612, y: 343, text: "/api", anchor: "middle" } },
    { pts: [[650, 398], [850, 398]], label: { x: 790, y: 413, text: "SQL", anchor: "middle" } },
    { pts: [[650, 425], [740, 425], [740, 468], [1010, 468]], dashed: true, label: { x: 880, y: 461, text: "SMTP :587", anchor: "middle" } },
    { pts: [[1010, 182], [825, 182]], dashed: true, label: { x: 915, y: 174, text: "watch & sync", anchor: "middle" } },
  ],
  original: {
    src: `${base}images/eks-architecture.webp`,
    alt: "Original Cloud Cart architecture diagram from the EKS microservices repository.",
    label: "Original diagram from the repo",
  },
};

export const cicd: Diagram = {
  id: "cicd",
  title: "CI/CD Pipeline Architecture",
  caption: "GitHub Actions to Amazon ECR, then Argo CD to EKS.",
  explain:
    "A push to main (or a manual run) starts GitHub Actions, which builds one image per service and pushes it to Amazon ECR tagged with the commit SHA. The workflow writes the new tag into each deployment manifest and commits it back with [skip ci]. Argo CD detects the change in Git and rolls it out to EKS.",
  w: 1120,
  h: 350,
  groups: [],
  nodes: [
    { x: 20, y: 50, w: 180, h: 76, label: "Developer", sub: "git push to main", tone: "slate" },
    { x: 240, y: 50, w: 180, h: 76, label: "GitHub", sub: "main branch or\nmanual run", tone: "slate" },
    { x: 460, y: 50, w: 180, h: 76, label: "GitHub Actions", sub: "checkout · AWS creds\nECR login", tone: "blue" },
    { x: 680, y: 50, w: 180, h: 76, label: "Docker build", sub: "one image per service\nfrom its Dockerfile", tone: "cyan" },
    { x: 900, y: 50, w: 180, h: 76, label: "Amazon ECR", sub: "tag = commit SHA\nscan on push", tone: "amber" },
    { x: 900, y: 210, w: 180, h: 76, label: "Update manifests", sub: "new image tag in\ndeployment.yml", tone: "blue" },
    { x: 680, y: 210, w: 180, h: 76, label: "Commit to Git", sub: "[skip ci] prevents\nretrigger loop", tone: "slate" },
    { x: 460, y: 210, w: 180, h: 76, label: "Argo CD", sub: "detects change\nand syncs", tone: "purple" },
    { x: 240, y: 210, w: 180, h: 76, label: "Amazon EKS", sub: "rollout in namespace\nmicroservices", tone: "green" },
    { x: 20, y: 210, w: 180, h: 76, label: "Running pods", sub: "image traceable to\nthe commit SHA", tone: "green" },
    { x: 20, y: 306, w: 1060, h: 32, label: "AWS keys, account ID and Git token are kept in encrypted GitHub secrets, not in the repository.", tone: "slate", note: true },
  ],
  edges: [
    { pts: [[200, 88], [240, 88]] },
    { pts: [[420, 88], [460, 88]] },
    { pts: [[640, 88], [680, 88]] },
    { pts: [[860, 88], [900, 88]] },
    { pts: [[990, 126], [990, 210]] },
    { pts: [[900, 248], [860, 248]] },
    { pts: [[680, 248], [640, 248]] },
    { pts: [[460, 248], [420, 248]] },
    { pts: [[240, 248], [200, 248]] },
  ],
};

export const terraform: Diagram = {
  id: "terraform",
  title: "Terraform Infrastructure Provisioning",
  caption: "Network, EKS and RDS declared in Terraform.",
  explain:
    "Terraform configuration (main.tf and rds.tf) declares the VPC with two public and two private subnets, an Internet Gateway, a NAT Gateway, an admin EC2 instance, the EKS cluster with a managed node group and add-ons, and an RDS MySQL database. One plan and apply creates the whole environment repeatably.",
  w: 1000,
  h: 440,
  groups: [
    { x: 230, y: 20, w: 750, h: 400, label: "VPC · 10.0.0.0/16 · us-east-1", tone: "slate" },
    { x: 250, y: 60, w: 340, h: 150, label: "Public subnets · 10.0.1.0/24, 10.0.2.0/24", tone: "green" },
    { x: 250, y: 230, w: 710, h: 170, label: "Private subnets · 10.0.3.0/24, 10.0.4.0/24", tone: "purple" },
  ],
  nodes: [
    { x: 20, y: 150, w: 170, h: 76, label: "Terraform config", sub: "main.tf · rds.tf\nplan, then apply", tone: "purple" },
    { x: 262, y: 100, w: 98, h: 60, label: "IGW", sub: "Internet GW", tone: "cyan" },
    { x: 372, y: 100, w: 98, h: 60, label: "NAT", sub: "Gateway", tone: "cyan" },
    { x: 482, y: 100, w: 98, h: 60, label: "Admin EC2", sub: "kubectl", tone: "slate" },
    { x: 620, y: 100, w: 150, h: 60, label: "EKS cluster", sub: "name: naresh", tone: "blue" },
    { x: 790, y: 90, w: 170, h: 80, label: "EKS add-ons", sub: "VPC CNI · CoreDNS\nkube-proxy · Pod Identity\nEBS CSI driver", tone: "blue" },
    { x: 270, y: 280, w: 200, h: 80, label: "Managed node group", sub: "t3.medium · desired 4\nmin 1 · max 6", tone: "green" },
    { x: 740, y: 280, w: 200, h: 80, label: "Amazon RDS", sub: "MySQL\ndefined in rds.tf", tone: "purple" },
  ],
  edges: [
    { pts: [[190, 188], [230, 188]] },
    { pts: [[421, 160], [421, 280]], dashed: true, label: { x: 430, y: 276, text: "egress", anchor: "start" } },
    { pts: [[660, 160], [660, 320], [470, 320]], label: { x: 668, y: 292, text: "manages", anchor: "start" } },
    { pts: [[470, 345], [740, 345]], label: { x: 605, y: 338, text: "SQL", anchor: "middle" } },
  ],
};

export const ha: Diagram = {
  id: "ha",
  title: "High Availability Three-Tier Architecture",
  caption: "ALB, Auto Scaling across two AZs, RDS Multi-AZ.",
  explain:
    "The load balancer spreads traffic across EC2 instances in an Auto Scaling group over two Availability Zones. The RDS primary replicates synchronously to a standby in another zone for automatic failover. CloudWatch provides health metrics and drives scaling.",
  w: 960,
  h: 400,
  groups: [
    { x: 140, y: 20, w: 810, h: 360, label: "VPC", tone: "slate" },
    { x: 320, y: 50, w: 350, h: 310, label: "Auto Scaling group", tone: "blue", dashed: true },
    { x: 340, y: 80, w: 310, h: 130, label: "Availability Zone A · private subnet", tone: "purple" },
    { x: 340, y: 225, w: 310, h: 120, label: "Availability Zone B · private subnet", tone: "purple" },
  ],
  nodes: [
    { x: 20, y: 175, w: 100, h: 56, label: "Users", sub: "Internet", tone: "slate" },
    { x: 160, y: 170, w: 140, h: 66, label: "Load Balancer", sub: "ALB · public subnets", tone: "blue" },
    { x: 360, y: 115, w: 270, h: 70, label: "EC2 instances", sub: "application tier", tone: "green" },
    { x: 360, y: 260, w: 270, h: 70, label: "EC2 instances", sub: "application tier", tone: "green" },
    { x: 720, y: 100, w: 200, h: 70, label: "RDS primary", sub: "Availability Zone A", tone: "purple" },
    { x: 720, y: 255, w: 200, h: 70, label: "RDS standby", sub: "Availability Zone B", tone: "purple" },
    { x: 160, y: 300, w: 140, h: 56, label: "CloudWatch", sub: "metrics · alarms", tone: "amber" },
  ],
  edges: [
    { pts: [[120, 203], [160, 203]] },
    { pts: [[300, 203], [310, 203], [310, 150], [360, 150]] },
    { pts: [[310, 203], [310, 295], [360, 295]] },
    { pts: [[630, 135], [720, 135]] },
    { pts: [[630, 295], [675, 295], [675, 152], [720, 152]] },
    { pts: [[820, 170], [820, 255]], dashed: true, label: { x: 830, y: 218, text: "sync replication", anchor: "start" } },
    { pts: [[300, 328], [320, 328]], dashed: true },
  ],
};

export const galleryDiagrams: Diagram[] = [threeTier, eks, cicd, terraform];
export const diagramById: Record<string, Diagram> = { [ha.id]: ha, [threeTier.id]: threeTier, [eks.id]: eks, [cicd.id]: cicd, [terraform.id]: terraform };
