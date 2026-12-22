// Single source of truth for personal details and links.
// Only verified information lives here. Leave `email` empty until you want one shown;
// the Contact section hides the mail button automatically when it is empty.

export const profile = {
  name: "Divyansh Verma",
  initials: "DV.",
  role: "DevOps Engineer | AWS Cloud | Infrastructure Automation",
  github: "https://github.com/Divyans1h",
  githubUser: "Divyans1h",
  linkedin: "https://www.linkedin.com/in/divyansh-verma-4822b1406",
  email: "", // e.g. "you@example.com" (optional)
  resume: `${import.meta.env.BASE_URL}resume.pdf`,
};

export const titles = [
  "DevOps Engineer",
  "AWS Cloud Engineer",
  "Infrastructure Automation Enthusiast",
  "Cloud-Native Technology Learner",
];

export const pillars = [
  {
    icon: "cloud",
    title: "Cloud Infrastructure",
    text: "Designing and deploying AWS infrastructure using VPC, EC2, IAM, RDS, ALB, and related services.",
  },
  {
    icon: "workflow",
    title: "Automation",
    text: "Building CI/CD workflows using Jenkins and GitHub Actions.",
  },
  {
    icon: "container",
    title: "Containerization",
    text: "Working with Docker, Kubernetes, Amazon EKS, Helm, and Argo CD.",
  },
  {
    icon: "layers",
    title: "Infrastructure as Code",
    text: "Provisioning and managing infrastructure using Terraform.",
  },
] as const;

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "Abdul Kalam University",
    period: "2025 – Present",
    status: "Pursuing",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "Shri Vaishnav Vidyapeeth Vishwavidyalaya",
    period: "2022 – 2025",
    status: "Completed",
  },
] as const;

export const opportunities = [
  "DevOps Intern",
  "Junior DevOps Engineer",
  "AWS Cloud Engineer",
  "Cloud Support Engineer",
  "Linux Administrator",
  "Cloud Operations Engineer",
];
