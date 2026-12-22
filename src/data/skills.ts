export type SkillCategory = {
  id: string;
  label: string;
  icon: "cloud" | "workflow" | "container" | "layers" | "activity" | "terminal" | "code";
  blurb: string;
  items: string[];
};

// Categorised, no percentages: each card says what the tools are used for.
export const skillCategories: SkillCategory[] = [
  {
    id: "cloud",
    label: "Cloud & AWS",
    icon: "cloud",
    blurb: "Networking, compute, database and access control for multi-AZ AWS environments.",
    items: ["EC2", "S3", "VPC", "IAM", "RDS", "ALB", "Auto Scaling", "Route 53", "NAT Gateway", "CloudWatch"],
  },
  {
    id: "cicd",
    label: "CI/CD & Version Control",
    icon: "workflow",
    blurb: "Automated build and delivery pipelines with code quality gates.",
    items: ["Jenkins", "GitHub Actions", "Maven", "SonarQube", "Git", "GitHub"],
  },
  {
    id: "containers",
    label: "Containers & Orchestration",
    icon: "container",
    blurb: "Packaging services as images and running them on Kubernetes with GitOps.",
    items: ["Docker", "Kubernetes", "Amazon EKS", "Helm", "Argo CD", "NGINX Ingress"],
  },
  {
    id: "iac",
    label: "Infrastructure as Code",
    icon: "layers",
    blurb: "Repeatable, version-controlled infrastructure provisioning.",
    items: ["Terraform", "Terraform Modules", "Variables", "Remote State Management"],
  },
  {
    id: "observability",
    label: "Monitoring & Logging",
    icon: "activity",
    blurb: "Metrics, dashboards and centralized logs for faster troubleshooting.",
    items: ["Prometheus", "Grafana", "EFK Stack", "CloudWatch"],
  },
  {
    id: "os",
    label: "Operating Systems",
    icon: "terminal",
    blurb: "Day-to-day Linux administration on servers.",
    items: ["Linux", "Amazon Linux", "Windows"],
  },
  {
    id: "scripting",
    label: "Programming & Scripting",
    icon: "code",
    blurb: "Scripting and small services used to automate and support deployments.",
    items: ["Python", "Bash basics"],
  },
];
