// Mirrors the pipeline in the Cloud Cart (EKS) project's .github/workflows/ci.yml.
export const workflowStages = [
  {
    id: "code",
    label: "Code",
    purpose: "Application code, Dockerfiles and Kubernetes manifests live together in one Git repository.",
  },
  {
    id: "github",
    label: "GitHub",
    purpose: "A push to main (or a manual run) triggers the workflow. Git is the single source of truth.",
  },
  {
    id: "ci",
    label: "CI Pipeline",
    purpose: "GitHub Actions checks out the repo, configures AWS credentials from encrypted secrets and logs in to Amazon ECR.",
  },
  {
    id: "build",
    label: "Build",
    purpose: "Each service is built from its own Dockerfile. A dedicated test stage is a planned improvement.",
  },
  {
    id: "image",
    label: "Docker Image",
    purpose: "Every image is tagged with the commit SHA so each deployment is traceable and rollbacks are exact.",
  },
  {
    id: "ecr",
    label: "Amazon ECR",
    purpose: "Images are pushed to per-service ECR repositories with scan-on-push enabled.",
  },
  {
    id: "eks",
    label: "Kubernetes / EKS",
    purpose: "The workflow writes the new image tag into each deployment.yml and commits it back with [skip ci] to avoid a loop.",
  },
  {
    id: "argocd",
    label: "Argo CD",
    purpose: "Argo CD watches the repository and syncs the changed manifests to the cluster (GitOps).",
  },
  {
    id: "observe",
    label: "Monitoring & Logging",
    purpose: "Prometheus and Grafana for metrics; the EFK stack (Elasticsearch, Fluent Bit, Kibana) for centralized logs.",
  },
] as const;
