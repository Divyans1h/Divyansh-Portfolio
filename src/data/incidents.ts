export type Incident = {
  id: string;
  title: string;
  area: "AWS" | "Linux" | "Containers" | "Kubernetes" | "CI/CD" | "Terraform" | "Web" | "Database";
  summary: string;
  problem: string;
  symptoms: string[];
  investigation: string[];
  commands: { cmd: string; note: string }[];
  rootCause: string;
  resolution: string[];
  prevention: string[];
};

// Learning-lab scenarios: written from hands-on practice and documentation,
// not claimed as production incidents. Placeholders like <instance-id> are meant to be replaced.
export const incidents: Incident[] = [
  {
    id: "ec2-status-check",
    title: "EC2 instance status check failure",
    area: "AWS",
    summary: "Instance shows 1/2 or 0/2 checks passed and is unreachable.",
    problem: "An EC2 instance is running but fails its status checks and stops responding to SSH or HTTP.",
    symptoms: [
      "Console shows 'Instance reachability check failed' or 'System reachability check failed'.",
      "SSH times out and the application is down.",
      "CloudWatch StatusCheckFailed metric is 1.",
    ],
    investigation: [
      "Separate the two checks: a system check failure points to AWS hardware or host, an instance check failure points to the OS or configuration.",
      "Read the console output and take a screenshot for boot errors such as a bad /etc/fstab or a kernel panic.",
      "Check recent changes: new fstab entry, full disk, firewall or network configuration edit.",
    ],
    commands: [
      { cmd: "aws ec2 describe-instance-status --instance-ids <instance-id> --include-all-instances", note: "Shows system and instance status separately." },
      { cmd: "aws ec2 get-console-output --instance-id <instance-id> --latest --output text", note: "Reads the boot log without logging in." },
      { cmd: "aws ec2 reboot-instances --instance-ids <instance-id>", note: "Soft reboot, a safe first step for an instance check failure." },
    ],
    rootCause: "Typically an OS-level problem such as a misconfigured /etc/fstab mount, exhausted memory or disk, or a broken network config. A system check failure is usually the underlying host.",
    resolution: [
      "For a system check failure, stop and start the instance so it moves to a healthy host.",
      "For an instance check failure, reboot; if it persists, detach the root volume, attach it to a rescue instance and fix the faulty file.",
      "Re-attach the volume and confirm both checks return to 2/2.",
    ],
    prevention: [
      "Add a CloudWatch alarm on StatusCheckFailed with auto-recover action.",
      "Use the nofail option for non-essential fstab mounts.",
      "Test OS config changes on a snapshot or staging instance first.",
    ],
  },
  {
    id: "linux-high-cpu",
    title: "Linux high CPU utilization",
    area: "Linux",
    summary: "A server is slow and the load average is far above the core count.",
    problem: "CPU stays near 100% and applications on the host respond slowly.",
    symptoms: ["Slow responses and timeouts.", "Load average much higher than the number of cores.", "CloudWatch CPUUtilization stays high."],
    investigation: [
      "Find which process is responsible, not just that CPU is high.",
      "Separate user time (application), system time (kernel) and iowait (disk).",
      "Check whether it is a runaway loop, a traffic spike or a misbehaving cron job.",
    ],
    commands: [
      { cmd: "uptime && nproc", note: "Compare load average with the number of cores." },
      { cmd: "top -o %CPU", note: "Interactive view sorted by CPU. Press 1 for per-core usage." },
      { cmd: "ps -eo pid,ppid,cmd,%cpu --sort=-%cpu | head", note: "Top CPU consumers as a snapshot." },
      { cmd: "vmstat 1 5", note: "Look at us, sy and wa columns to see where time is going." },
    ],
    rootCause: "Examples: an application stuck in a loop, a missing database index causing heavy queries, or an undersized instance for the traffic.",
    resolution: [
      "Restart or fix the offending service; use 'systemctl restart <service>' for managed services.",
      "Lower process priority with renice if it must keep running.",
      "Scale up the instance type or add instances behind the load balancer if the load is legitimate.",
    ],
    prevention: ["CloudWatch alarm on sustained CPU.", "Auto Scaling policy based on CPU.", "Load test before releases."],
  },
  {
    id: "disk-full",
    title: "Disk space exhaustion",
    area: "Linux",
    summary: "Writes fail with 'No space left on device'.",
    problem: "The root or data volume is 100% used and services cannot write logs, temp files or data.",
    symptoms: ["'No space left on device' errors.", "Services crash or fail to start.", "Package installs fail."],
    investigation: [
      "Check space and inodes: a disk can be 'full' because of inodes even with free blocks.",
      "Drill down directory by directory to find the large consumer.",
      "Look for deleted files still held open by a running process.",
    ],
    commands: [
      { cmd: "df -h && df -i", note: "Disk usage and inode usage per filesystem." },
      { cmd: "sudo du -xh / --max-depth=1 2>/dev/null | sort -rh | head", note: "Largest top-level directories on the root filesystem." },
      { cmd: "sudo journalctl --disk-usage", note: "How much space the systemd journal uses." },
      { cmd: "sudo lsof +L1", note: "Deleted files still open, which keep space allocated." },
    ],
    rootCause: "Commonly unrotated application logs, old Docker images and layers, or a large core dump or temp file.",
    resolution: [
      "Rotate or remove old logs (sudo journalctl --vacuum-time=7d).",
      "Clean unused container data with 'docker system prune' after checking what it will remove.",
      "Restart the process holding deleted files, or extend the EBS volume and grow the filesystem.",
    ],
    prevention: ["Configure logrotate.", "CloudWatch disk usage alarm.", "Ship logs off the host (for example with the EFK stack)."],
  },
  {
    id: "docker-exit",
    title: "Docker container exiting unexpectedly",
    area: "Containers",
    summary: "A container starts and then stops within seconds.",
    problem: "A container shows status Exited shortly after 'docker run', so the service never stays up.",
    symptoms: ["'docker ps' does not list it, 'docker ps -a' shows Exited (1) or Exited (137).", "The app endpoint is unreachable."],
    investigation: [
      "Read the exit code: 0 means the main process finished normally, 1 an application error, 137 usually SIGKILL or out-of-memory, 127 command not found.",
      "Read the logs for the actual error message.",
      "Confirm the main process is a long-running foreground process.",
    ],
    commands: [
      { cmd: "docker ps -a", note: "Lists stopped containers with their exit codes." },
      { cmd: "docker logs --tail 100 <container>", note: "Application output before it exited." },
      { cmd: "docker inspect <container> --format '{{.State.ExitCode}} {{.State.OOMKilled}}'", note: "Exit code and whether it was OOM-killed." },
      { cmd: "docker run -it --entrypoint sh <image>", note: "Open a shell in the image to test the command manually." },
    ],
    rootCause: "Examples: wrong CMD or ENTRYPOINT, missing environment variable, a process that daemonizes into the background, or exceeding the memory limit.",
    resolution: [
      "Run the app in the foreground (for example gunicorn without a daemon flag, or 'nginx -g \"daemon off;\"').",
      "Provide the required environment variables or config.",
      "Raise the memory limit if OOMKilled is true.",
    ],
    prevention: ["Add a HEALTHCHECK.", "Set a restart policy.", "Test the image locally before pushing."],
  },
  {
    id: "k8s-crashloop",
    title: "Kubernetes CrashLoopBackOff",
    area: "Kubernetes",
    summary: "A pod keeps restarting and Kubernetes backs off between attempts.",
    problem: "The container starts, crashes, and is restarted repeatedly with increasing delays.",
    symptoms: ["Pod status CrashLoopBackOff with a growing RESTARTS count.", "The service has no ready endpoints."],
    investigation: [
      "Look at the logs of the previous (crashed) container, not just the current one.",
      "Read 'describe pod' events and the last state reason (Error, OOMKilled).",
      "Check config: environment variables, ConfigMap or Secret references, probes and resource limits.",
    ],
    commands: [
      { cmd: "kubectl get pods -n <namespace>", note: "See status and restart count." },
      { cmd: "kubectl logs <pod> -n <namespace> --previous", note: "Logs from the last crashed container." },
      { cmd: "kubectl describe pod <pod> -n <namespace>", note: "Events, last state, exit code and probe failures." },
      { cmd: "kubectl get deploy <name> -n <namespace> -o yaml", note: "Review env, probes and resource limits." },
    ],
    rootCause: "Frequent causes: application error at startup, missing config or database connection details, failing liveness probe, or memory limit too low (OOMKilled).",
    resolution: [
      "Fix the configuration or code error and apply the updated manifest.",
      "Correct probe paths, ports and initial delay if the probe is killing a healthy but slow app.",
      "Increase the memory limit if the last state shows OOMKilled.",
    ],
    prevention: ["Use readiness and startup probes properly.", "Set sensible requests and limits.", "Validate manifests before deploy."],
  },
  {
    id: "k8s-imagepull",
    title: "Kubernetes ImagePullBackOff",
    area: "Kubernetes",
    summary: "The pod cannot download its container image.",
    problem: "A pod stays in ErrImagePull or ImagePullBackOff and never starts.",
    symptoms: ["Pod status ErrImagePull then ImagePullBackOff.", "Events mention 'manifest unknown', 'not found' or 'unauthorized'."],
    investigation: [
      "Read the events for the exact error.",
      "Check the image name and tag for typos and confirm the tag exists in the registry.",
      "For a private registry like ECR, check authentication and node IAM permissions.",
    ],
    commands: [
      { cmd: "kubectl describe pod <pod> -n <namespace>", note: "The Events section shows the pull error." },
      { cmd: "aws ecr describe-images --repository-name <repo> --query 'imageDetails[].imageTags'", note: "Confirm the tag exists in ECR." },
      { cmd: "kubectl get deploy <name> -n <namespace> -o jsonpath='{.spec.template.spec.containers[*].image}'", note: "Check the exact image reference." },
    ],
    rootCause: "A wrong or missing tag (for example the pipeline has not pushed yet), a wrong registry or region, or nodes lacking permission to pull from ECR.",
    resolution: [
      "Correct the image reference or push the missing tag.",
      "Attach the ECR read policy to the node role (AmazonEC2ContainerRegistryReadOnly) or configure an image pull secret.",
      "Delete the pod so it is recreated, or roll out the deployment again.",
    ],
    prevention: ["Tag images by commit SHA, never rely on 'latest'.", "Make the pipeline update manifests only after a successful push."],
  },
  {
    id: "jenkins-failure",
    title: "Jenkins pipeline failure",
    area: "CI/CD",
    summary: "A build turns red and blocks the release.",
    problem: "A Jenkins pipeline fails at a stage such as checkout, build, test or deploy.",
    symptoms: ["Build marked FAILURE with a red stage in the stage view.", "Errors such as 'command not found', 'permission denied' or a Maven compile error."],
    investigation: [
      "Open the Console Output and scroll to the first error, not the last line.",
      "Identify which stage failed and whether it fails on every run or intermittently.",
      "Compare the build agent environment with your local one: tool versions, PATH, credentials.",
    ],
    commands: [
      { cmd: "sudo journalctl -u jenkins -n 100 --no-pager", note: "Jenkins service log on the server." },
      { cmd: "mvn -B clean verify", note: "Reproduce a Maven build locally." },
      { cmd: "sudo -u jenkins <command>", note: "Run a command as the jenkins user to find permission problems." },
    ],
    rootCause: "Examples: tool not configured on the agent, missing or expired credentials, a failing test or quality gate, or a full workspace disk.",
    resolution: [
      "Install or configure the missing tool and set it in Global Tool Configuration.",
      "Re-add the credential or fix its ID in the Jenkinsfile.",
      "Fix the failing test or code issue and re-run.",
    ],
    prevention: ["Keep the Jenkinsfile in Git.", "Pin tool versions.", "Clean old workspaces and builds automatically."],
  },
  {
    id: "terraform-lock",
    title: "Terraform state locking",
    area: "Terraform",
    summary: "terraform plan or apply refuses to run because the state is locked.",
    problem: "Terraform stops with 'Error acquiring the state lock', so no changes can be applied.",
    symptoms: ["Error message showing a lock ID, who holds it and when it was created.", "Pipeline stuck or failing at plan."],
    investigation: [
      "Check whether another apply is genuinely running (a teammate or a CI job).",
      "Read the lock info: operation, who and when.",
      "Only treat it as stale if you are sure no run is active, for example after a crashed session.",
    ],
    commands: [
      { cmd: "terraform plan", note: "The error output shows the lock ID and holder." },
      { cmd: "terraform force-unlock <LOCK_ID>", note: "Releases a stale lock. Use only when you are certain nothing is running." },
      { cmd: "terraform state list", note: "Confirm state is readable after unlocking." },
    ],
    rootCause: "A previous run was interrupted (closed terminal, cancelled pipeline, network drop) before releasing the lock, or two runs started at once.",
    resolution: [
      "Wait if another run is active.",
      "If stale, run force-unlock with the lock ID, then plan again and review the diff.",
    ],
    prevention: ["Use remote state with locking (for example S3 with a lock mechanism).", "Run applies from one CI job at a time.", "Avoid cancelling applies mid-run."],
  },
  {
    id: "iam-accessdenied",
    title: "AWS IAM AccessDenied",
    area: "AWS",
    summary: "An API call or CLI command is rejected with AccessDenied.",
    problem: "A user, role or service gets 'AccessDenied' or 'UnauthorizedOperation' when calling an AWS API.",
    symptoms: ["Error naming the action, for example 'not authorized to perform: s3:GetObject'.", "Works for one identity but not another."],
    investigation: [
      "Confirm who you really are: the active identity is often not the one you expect.",
      "Read the denied action and resource from the error message.",
      "Check the identity policy, resource policy (such as a bucket policy), permissions boundary and any explicit Deny.",
    ],
    commands: [
      { cmd: "aws sts get-caller-identity", note: "Shows the account, user or role in use." },
      { cmd: "aws iam list-attached-role-policies --role-name <role>", note: "Managed policies attached to a role." },
      { cmd: "aws iam simulate-principal-policy --policy-source-arn <arn> --action-names s3:GetObject", note: "Test whether an identity may perform an action." },
    ],
    rootCause: "The policy lacks the action or resource, an explicit Deny or boundary blocks it, or the wrong role or credentials are being used (for example an EC2 with no instance profile).",
    resolution: [
      "Add only the specific action and resource needed, following least privilege.",
      "Attach the correct IAM role to the EC2 instance or service instead of using access keys.",
      "Retest and confirm with simulate-principal-policy.",
    ],
    prevention: ["Use roles instead of long-lived keys.", "Start from least privilege and add as needed.", "Review access with IAM Access Analyzer."],
  },
  {
    id: "nginx-502",
    title: "NGINX 502 Bad Gateway",
    area: "Web",
    summary: "The proxy is up but cannot get a valid answer from the backend.",
    problem: "Users see '502 Bad Gateway' from NGINX when it forwards requests to the backend application.",
    symptoms: ["502 page on /api or on the whole site.", "NGINX error log shows 'connect() failed' or 'upstream prematurely closed connection'."],
    investigation: [
      "Check whether the backend service is running and listening on the expected port.",
      "Verify the proxy_pass address and port match the backend.",
      "Test connectivity from the proxy host and review security group and firewall rules.",
    ],
    commands: [
      { cmd: "sudo tail -n 50 /var/log/nginx/error.log", note: "The upstream error is logged here." },
      { cmd: "sudo systemctl status <backend-service>", note: "Is the application running?" },
      { cmd: "sudo ss -tlnp | grep <port>", note: "Is anything listening on the backend port?" },
      { cmd: "curl -i http://<backend-private-ip>:<port>/health", note: "Test the backend directly from the proxy host." },
      { cmd: "sudo nginx -t", note: "Validate the configuration before reloading." },
    ],
    rootCause: "The backend is stopped or crashed, listens on a different port or interface, or a security group blocks the proxy from reaching it.",
    resolution: [
      "Start or restart the backend service and fix why it crashed.",
      "Correct proxy_pass to the right private IP and port.",
      "Allow the backend port from the proxy's security group, then 'sudo nginx -t && sudo systemctl reload nginx'.",
    ],
    prevention: ["Run the backend under systemd with Restart=always.", "Add health checks.", "Alert on 5xx rates."],
  },
  {
    id: "rds-connectivity",
    title: "RDS connectivity failure",
    area: "Database",
    summary: "The application times out or is refused when connecting to the database.",
    problem: "The backend cannot connect to Amazon RDS, so login or data requests fail.",
    symptoms: ["Connection timed out, or 'Access denied for user'.", "Application health check reports the database as unavailable."],
    investigation: [
      "Timeout usually means a network path problem; 'access denied' means credentials or grants.",
      "Check the RDS security group allows the DB port from the application's security group.",
      "Confirm the endpoint, port and that the instance is Available and in the same VPC.",
    ],
    commands: [
      { cmd: "aws rds describe-db-instances --db-instance-identifier <id> --query 'DBInstances[0].[DBInstanceStatus,Endpoint.Address]'", note: "Status and endpoint." },
      { cmd: "nc -zv <rds-endpoint> 3306", note: "Test TCP reachability to the database port from the app server." },
      { cmd: "mysql -h <rds-endpoint> -P 3306 -u <user> -p", note: "Test credentials directly." },
    ],
    rootCause: "A security group missing the inbound rule from the backend, the wrong endpoint or credentials in the .env file, or a database that is still starting or stopped.",
    resolution: [
      "Allow the database port only from the backend's security group.",
      "Fix the endpoint and credentials in the environment file and restart the service.",
      "Confirm the connection from the server first, then retest the application.",
    ],
    prevention: ["Keep RDS private and use security-group references.", "Add a /db-health endpoint.", "Store credentials in a secrets manager."],
  },
  {
    id: "cicd-deploy-failure",
    title: "CI/CD deployment failure",
    area: "CI/CD",
    summary: "The pipeline builds but the new version never reaches the cluster.",
    problem: "A GitHub Actions run fails, or it succeeds but Argo CD shows the app OutOfSync or Degraded.",
    symptoms: ["Failed step such as ECR login or docker push.", "Argo CD application OutOfSync, Degraded or Progressing for a long time.", "Old version still serving traffic."],
    investigation: [
      "Open the failed workflow step and read the first error.",
      "Check secrets and permissions: AWS credentials, region and ECR repository access.",
      "If the pipeline passed, compare the image tag in Git with what the cluster runs, and read Argo CD's sync status and events.",
    ],
    commands: [
      { cmd: "aws sts get-caller-identity", note: "Verify the credentials the pipeline uses." },
      { cmd: "kubectl get application -n argocd", note: "Sync and health status of Argo CD applications." },
      { cmd: "kubectl rollout status deploy/<name> -n <namespace>", note: "Is the rollout progressing?" },
      { cmd: "kubectl describe deploy <name> -n <namespace>", note: "Events and conditions for the deployment." },
    ],
    rootCause: "Examples: expired or missing secrets, an ECR repository or permission problem, a manifest not updated with the new tag, or the new pods failing (see CrashLoopBackOff and ImagePullBackOff).",
    resolution: [
      "Fix the secret or permission and re-run the workflow.",
      "Ensure the manifest holds the new image tag, then let Argo CD sync.",
      "If the new version is unhealthy, roll back by reverting the commit in Git.",
    ],
    prevention: ["Rotate secrets on a schedule and prefer short-lived credentials.", "Add a test stage before the build.", "Keep Git as the single source of truth so rollbacks are a revert."],
  },
];
