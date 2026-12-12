import { course, department, M, Q } from '../helpers.js';

export default department('IT', [
  course('cloud-computing', 'Cloud Computing', 'Cloud', 'Beginner', 26,
    'Understand cloud service and deployment models, core services for compute, storage and networking, and cloud economics.',
    ['cloud', 'aws', 'azure', 'iaas', 'serverless'],
    [
      M('Cloud Concepts and Service Models', 25, 'What makes something "cloud" and the IaaS, PaaS and SaaS models.', `
        Cloud computing delivers computing resources over the internet on demand, paid for as you use them. NIST lists five essential characteristics:
        - On-demand self-service: provision resources without talking to a person.
        - Broad network access over standard protocols.
        - Resource pooling: providers serve many customers from shared hardware (multi-tenancy).
        - Rapid elasticity: scale up and down quickly, often automatically.
        - Measured service: usage is metered and billed.

        Service models divide responsibility between you and the provider:
        - IaaS (Infrastructure as a Service): you rent virtual machines, storage and networks and manage the operating system and everything above it. Examples: Amazon EC2, Azure Virtual Machines.
        - PaaS (Platform as a Service): the provider manages the OS and runtime; you deploy code. Examples: Google App Engine, Azure App Service, Heroku.
        - SaaS (Software as a Service): you use a finished application, such as Gmail or Microsoft 365.
        - FaaS (serverless functions) runs small functions in response to events and bills per execution, for example AWS Lambda.

        The further you move from IaaS to SaaS, the less you manage and the less you can customise. The shared responsibility model makes the boundary explicit: the provider secures the cloud itself (data centres, hardware, hypervisor), while customers secure what they put in it (data, identities, configurations).`),
      M('Deployment Models and Virtualisation', 25, 'Public, private, hybrid and multi-cloud, and how virtualisation enables them.', `
        Deployment models describe who owns and uses the infrastructure:
        - Public cloud: shared infrastructure owned by a provider such as AWS, Microsoft Azure or Google Cloud. It offers no upfront cost and huge scale.
        - Private cloud: cloud-style infrastructure dedicated to one organisation, on premises or hosted. It gives more control and can satisfy strict compliance rules.
        - Hybrid cloud: private and public clouds connected, so a bank might keep core records on premises and burst analytics workloads to the public cloud.
        - Multi-cloud: using several public providers to avoid lock-in or to pick the best service from each.
        - Community cloud: shared by organisations with common needs, such as government departments.

        Virtualisation makes the cloud possible. A hypervisor runs several virtual machines (VMs) on one physical server, each with its own operating system.
        - Type 1 (bare-metal) hypervisors such as VMware ESXi, Microsoft Hyper-V and KVM run directly on the hardware and are used in data centres.
        - Type 2 (hosted) hypervisors such as VirtualBox run on top of an ordinary operating system and suit desktops.

        Containers are lighter: they share the host kernel and isolate processes, so they start in seconds and use far less memory than VMs. Many cloud services run containers inside VMs to combine strong isolation with efficiency.`),
      M('Compute, Storage and Networking Services', 30, 'Virtual machines, object, block and file storage, and virtual networks.', `
        Every cloud provider offers the same building blocks under different names.

        Compute:
        - Virtual machines (EC2, Azure VMs, Compute Engine) come in instance types sized by CPU, memory and GPU.
        - Auto-scaling groups add or remove VMs based on load, and load balancers spread traffic across them.
        - Managed container platforms (EKS, AKS, GKE) and serverless functions remove more operational work.

        Storage:
        - Object storage (Amazon S3, Azure Blob Storage) stores files as objects in buckets, accessed over HTTP. It is very durable (S3 is designed for 99.999999999% durability) and cheap, ideal for backups, media and data lakes. Storage classes trade access speed for price, down to archive tiers.
        - Block storage (EBS, Azure Disks) acts as a virtual hard disk attached to one VM, for databases and operating systems.
        - File storage (EFS, Azure Files) is a shared network file system that many VMs mount at once.

        Networking:
        - A virtual private cloud (VPC) is your isolated network, divided into public subnets (with a route to the internet gateway) and private subnets.
        - Security groups are stateful firewalls around instances.
        - A CDN (CloudFront, Azure Front Door) caches content at edge locations near users.

        Regions are separate geographic areas; availability zones are isolated data centres within a region. Spreading across zones protects against a single data-centre failure.`),
      M('Cloud Security and Identity', 25, 'IAM, least privilege, encryption and common misconfigurations.', `
        In the cloud, identity is the new perimeter: anyone with valid credentials can reach resources from anywhere.

        Identity and Access Management (IAM) controls who can do what:
        - Users represent people; roles are assumed by services or people for temporary credentials; policies are JSON documents that allow or deny actions on resources.
        - Follow least privilege: grant only the permissions a task needs, and review them regularly.
        - Protect the root or owner account with multi-factor authentication (MFA) and do not use it for daily work.
        - Give applications roles instead of long-lived access keys hard-coded in source code.

        Protect data:
        - Encrypt at rest with keys managed by a key management service (KMS), and in transit with TLS.
        - Back up important data and test restores.

        Most cloud breaches come from misconfiguration rather than sophisticated attacks: storage buckets left publicly readable, overly permissive security groups such as SSH open to 0.0.0.0/0, leaked access keys in public repositories and unpatched virtual machines.

        Use the provider's tools to stay safe: audit logs (CloudTrail, Azure Activity Log), configuration checks (AWS Config, Azure Policy), threat detection services and budget alerts that also flag unexpected usage, which can signal compromised credentials used for crypto mining.`),
      M('Cloud Economics and Architecture', 25, 'Pricing models, cost optimisation and the Well-Architected principles.', `
        The cloud turns capital expenditure (buying servers) into operational expenditure (paying monthly), but costs grow quickly without discipline.

        Pricing models:
        - On-demand: pay by the second or hour with no commitment. It is flexible but costs the most.
        - Reserved instances and savings plans: commit to one or three years for discounts of up to about 70%, suitable for steady workloads.
        - Spot (preemptible) instances: use spare capacity at deep discounts, but they can be reclaimed at short notice, so they suit fault-tolerant batch jobs.
        - Serverless and managed services bill per request or per gigabyte, which is ideal for spiky or low traffic.

        Cost optimisation habits: right-size instances to their real usage, switch off development environments at night, move old data to cheaper storage tiers with lifecycle rules, delete unattached disks and idle load balancers, tag resources by team and project, and set budgets with alerts. Data transfer out of the cloud (egress) is often an overlooked cost.

        The Well-Architected Framework used by the major providers organises good design into pillars: operational excellence, security, reliability, performance efficiency, cost optimisation and sustainability.

        Design for failure: assume any component can fail, spread across availability zones, automate recovery, and keep infrastructure as code so environments can be rebuilt quickly.`),
    ],
    [
      Q('Cloud Concepts and Service Models', 'Deploying your code while the provider manages the OS and runtime is…', ['IaaS', 'PaaS', 'SaaS', 'On-premises'], 1, 'PaaS manages the platform; you only bring the application.'),
      Q('Cloud Concepts and Service Models', 'Under the shared responsibility model, who secures the data a customer stores?', ['The provider', 'The customer', 'The ISP', 'Nobody'], 1, 'The provider secures the cloud; the customer secures what they put in it.'),
      Q('Deployment Models and Virtualisation', 'Using AWS and Azure together to avoid lock-in is called…', ['Private cloud', 'Hybrid cloud', 'Multi-cloud', 'Community cloud'], 2, 'Multi-cloud means using several public cloud providers.'),
      Q('Deployment Models and Virtualisation', 'Why do containers start faster than virtual machines?', ['They have more RAM', 'They share the host kernel instead of booting a full OS', 'They run on GPUs', 'They skip networking'], 1, 'Containers isolate processes on a shared kernel, avoiding a full OS boot.'),
      Q('Compute, Storage and Networking Services', 'Which storage type is best for storing millions of images served over HTTP?', ['Block storage', 'Object storage', 'Instance RAM', 'File storage on one VM'], 1, 'Object storage like S3 is cheap, durable and accessed over HTTP.'),
      Q('Compute, Storage and Networking Services', 'What is an availability zone?', ['A pricing tier', 'An isolated data centre within a region', 'A user group', 'A CDN edge location'], 1, 'Zones are separate data centres in one region; using several protects against a single failure.'),
      Q('Cloud Security and Identity', 'What does the principle of least privilege mean?', ['Give everyone admin access', 'Grant only the permissions a task needs', 'Share one account', 'Disable logging'], 1, 'Minimal permissions limit the damage from mistakes or compromised credentials.'),
      Q('Cloud Security and Identity', 'What causes most cloud data breaches?', ['Hardware theft', 'Misconfiguration such as public buckets', 'Solar flares', 'Slow networks'], 1, 'Publicly exposed storage and overly open permissions are the most common cause.'),
      Q('Cloud Economics and Architecture', 'Which pricing option suits a fault-tolerant batch job at the lowest cost?', ['On-demand', 'Reserved instances', 'Spot instances', 'Dedicated hosts'], 2, 'Spot capacity is heavily discounted but can be reclaimed, which batch jobs tolerate.'),
      Q('Cloud Economics and Architecture', 'Which cost is often overlooked when planning cloud budgets?', ['Data transfer out (egress)', 'Free tier usage', 'Uploading data in', 'IAM users'], 0, 'Egress charges for data leaving the cloud can be significant.'),
    ]),

  course('devops-and-ci-cd', 'DevOps & CI/CD', 'DevOps', 'Intermediate', 28,
    'Ship software faster and safer with Git workflows, CI/CD pipelines, containers, infrastructure as code and monitoring.',
    ['devops', 'ci/cd', 'git', 'docker', 'kubernetes'],
    [
      M('DevOps Culture and Practices', 20, 'Breaking down silos between development and operations.', `
        DevOps is a culture and set of practices that unites software development (Dev) and IT operations (Ops) so teams deliver changes quickly and reliably. Traditionally, developers wanted to ship features while operations wanted stability; DevOps aligns both around shared ownership of the whole life cycle.

        The CALMS framework summarises DevOps: Culture (shared responsibility, no blame), Automation (builds, tests, deployments, infrastructure), Lean (small batches, removing waste), Measurement (data-driven decisions) and Sharing (knowledge and tools).

        The DORA research programme identified four key metrics of software delivery performance:
        - Deployment frequency: how often you release to production.
        - Lead time for changes: from code commit to running in production.
        - Change failure rate: the share of deployments that cause a failure.
        - Time to restore service after an incident.
        Elite teams deploy on demand, many times a day, with low failure rates and recover within an hour.

        Practices that support these metrics include version control for everything, trunk-based development with small, frequent merges, automated testing, continuous integration and delivery, infrastructure as code, monitoring and blameless post-incident reviews that fix systems rather than blame people.

        Site Reliability Engineering (SRE), from Google, applies software engineering to operations and uses service level objectives and error budgets to balance speed and reliability.`),
      M('Version Control with Git', 25, 'Commits, branches, merging, rebasing and team workflows.', `
        Git is a distributed version control system: every clone has the full history, so you can commit, branch and view history offline.

        Core concepts:
        - The working directory holds your files; the staging area (index) holds changes selected for the next commit; the repository stores committed snapshots.
        - git add stages changes, git commit records a snapshot with a message, git push sends commits to a remote and git pull fetches and merges remote changes.
        - A branch is a lightweight movable pointer to a commit, so creating one is instant: git switch -c feature/login.

        Integrating branches:
        - Merge combines histories and creates a merge commit, preserving exactly what happened.
        - Rebase replays your commits on top of another branch, producing a linear history. Never rebase commits that others have already pulled, because it rewrites history.
        - Conflicts occur when both sides change the same lines; Git marks them and you resolve them by hand.

        Team workflows:
        - Feature branches with pull requests allow code review and automated checks before merging.
        - Trunk-based development keeps branches very short-lived and merges to main often, hiding unfinished work behind feature flags.
        - Git Flow uses long-lived develop and release branches and suits scheduled releases.

        Write clear commit messages, commit small logical changes and never commit secrets; a .gitignore file excludes build output and local configuration.`),
      M('Continuous Integration and Delivery', 30, 'Automated pipelines that build, test and deploy every change.', `
        Continuous integration (CI) means developers merge small changes into the main branch frequently, and every change automatically triggers a build and tests. Problems are found within minutes, while the change is fresh, instead of during a painful integration phase weeks later.

        A typical pipeline, defined as code in tools such as GitHub Actions, GitLab CI or Jenkins:
        1. Checkout the code.
        2. Install dependencies, using caching to stay fast.
        3. Lint and run static analysis.
        4. Run unit tests, then integration tests.
        5. Scan for vulnerabilities in dependencies and container images.
        6. Build an artefact, such as a container image tagged with the commit ID.
        7. Deploy to a staging environment and run smoke tests.
        8. Promote the same artefact to production.

        Continuous delivery keeps the software always releasable, with deployment to production a button press. Continuous deployment goes further: every change that passes the pipeline is released automatically.

        Principles: build once and deploy the same artefact everywhere; keep the pipeline fast (under about ten minutes for feedback); fix a broken main branch immediately; and keep configuration and secrets out of the code, injected per environment.

        Deployment strategies reduce risk: rolling updates replace instances gradually, blue–green deployments switch traffic between two identical environments and canary releases expose a small share of users first.`),
      M('Containers and Orchestration', 30, 'Docker images and containers, and Kubernetes for running them at scale.', `
        Containers package an application with its dependencies so it runs the same everywhere, ending "it works on my machine".

        Docker basics:
        - A Dockerfile lists the steps to build an image: a base image (FROM node:20-alpine), copying files, installing dependencies and the command to run.
        - An image is a read-only template built from layers; each instruction creates a layer that is cached, so put rarely changing steps, such as dependency installation, before frequently changing ones, such as copying source code.
        - A container is a running instance of an image. docker run -p 8080:80 nginx maps a host port to the container.
        - Multi-stage builds compile in one stage and copy only the output into a small runtime image.
        - Volumes persist data beyond the container's life; Docker Compose runs multi-container applications from a YAML file.

        Kubernetes orchestrates containers across a cluster:
        - A Pod is the smallest deployable unit, one or more containers sharing a network namespace.
        - A Deployment declares the desired number of replicas and manages rolling updates and rollbacks.
        - A Service gives pods a stable address and load-balances between them; an Ingress routes external HTTP traffic.
        - ConfigMaps and Secrets inject configuration.
        - Kubernetes continuously reconciles the actual state with the declared state, restarting failed containers and rescheduling pods from failed nodes.`),
      M('Infrastructure as Code and Monitoring', 25, 'Terraform and configuration management, plus observability.', `
        Infrastructure as Code (IaC) manages servers, networks and cloud resources through versioned files instead of manual clicks. Changes are reviewed like code, environments are reproducible and disaster recovery becomes "run the script again".

        - Terraform is declarative: you describe the desired end state in HCL, terraform plan shows what will change and terraform apply makes it so. A state file tracks what exists and must be stored safely and shared, for example in remote storage with locking.
        - Configuration management tools such as Ansible, Chef and Puppet configure software on servers. Ansible is agentless and uses YAML playbooks over SSH. Good tasks are idempotent: running them twice leaves the system in the same state.
        - Immutable infrastructure replaces servers with freshly built images instead of patching them in place, avoiding configuration drift.

        Monitoring and observability tell you whether the system is healthy and why it is not:
        - Metrics are numeric time series, such as request rate, error rate and latency, collected by Prometheus and visualised in Grafana.
        - Logs record discrete events; centralised logging (the ELK stack, Loki) lets you search across services.
        - Traces follow a single request through many services, using tools such as Jaeger and OpenTelemetry.

        Alert on user-facing symptoms (high error rate, slow responses) rather than every internal cause, and define service level objectives, such as 99.9% of requests succeeding, to decide when to act.`),
    ],
    [
      Q('DevOps Culture and Practices', 'Which is one of the four DORA metrics?', ['Lines of code per day', 'Deployment frequency', 'Number of meetings', 'Server count'], 1, 'DORA metrics: deployment frequency, lead time, change failure rate and time to restore.'),
      Q('DevOps Culture and Practices', 'What is the aim of a blameless post-incident review?', ['Find who to punish', 'Improve systems and processes so the failure does not repeat', 'Avoid writing reports', 'Delay releases'], 1, 'Blameless reviews encourage honesty and focus on fixing root causes.'),
      Q('Version Control with Git', 'Why should you not rebase commits that others have already pulled?', ['Rebase deletes files', 'It rewrites history, causing conflicts for everyone else', 'It is slower than merge', 'It only works locally'], 1, 'Rebased commits get new IDs, so collaborators’ histories diverge.'),
      Q('Version Control with Git', 'What does git add do?', ['Creates a commit', 'Stages changes for the next commit', 'Pushes to the remote', 'Creates a branch'], 1, 'git add moves changes into the staging area.'),
      Q('Continuous Integration and Delivery', 'What is the difference between continuous delivery and continuous deployment?', ['There is none', 'Deployment releases every passing change automatically; delivery keeps it releasable on demand', 'Delivery skips tests', 'Deployment is manual'], 1, 'Continuous deployment removes the manual release step.'),
      Q('Continuous Integration and Delivery', 'Why build an artefact once and promote it through environments?', ['It saves disk space', 'Production runs exactly what was tested', 'It avoids version control', 'It is required by Git'], 1, 'Rebuilding per environment risks differences between what was tested and what is deployed.'),
      Q('Containers and Orchestration', 'Why put dependency installation before copying source code in a Dockerfile?', ['It is required syntax', 'The dependency layer stays cached when only source code changes', 'It makes images larger', 'It runs tests'], 1, 'Layer caching reuses the expensive install step until dependencies change.'),
      Q('Containers and Orchestration', 'Which Kubernetes object keeps a desired number of pod replicas running?', ['Service', 'Deployment', 'ConfigMap', 'Ingress'], 1, 'A Deployment manages ReplicaSets and rolling updates.'),
      Q('Infrastructure as Code and Monitoring', 'What does terraform plan do?', ['Destroys resources', 'Shows what changes would be made without applying them', 'Installs Terraform', 'Monitors servers'], 1, 'plan previews the difference between the desired and current state.'),
      Q('Infrastructure as Code and Monitoring', 'Following one request across many microservices is done with…', ['Metrics', 'Logs only', 'Distributed tracing', 'Backups'], 2, 'Traces link spans from each service handling the same request.'),
    ]),

  course('linux-system-administration', 'Linux System Administration', 'Systems Administration', 'Beginner', 26,
    'Run Linux servers confidently: the shell, files and permissions, users, processes, services, networking and scripting.',
    ['linux', 'shell', 'bash', 'permissions', 'systemd'],
    [
      M('The Linux Shell and File System', 25, 'Navigating the file system hierarchy and essential commands.', `
        Linux powers most servers, cloud instances and embedded devices, and administrators work mainly through the shell, usually Bash.

        Everything starts at the root directory /. The Filesystem Hierarchy Standard places files predictably:
        - /home for user home directories and /root for the administrator;
        - /etc for configuration files;
        - /var for variable data such as logs (/var/log);
        - /bin and /usr/bin for programs;
        - /tmp for temporary files;
        - /dev for device files and /proc for kernel and process information.

        Essential commands:
        - pwd shows the current directory, ls -la lists files including hidden ones, cd changes directory.
        - mkdir -p creates nested directories; cp, mv and rm copy, move and remove (rm -r removes directories recursively, with no recycle bin).
        - cat, less, head and tail view files; tail -f follows a log as it grows.
        - find /var/log -name "*.log" -mtime -1 finds files changed in the last day; grep -rn "error" . searches text.

        Pipes (|) send one command's output to another: ps aux | grep nginx. Redirection writes output to files: > overwrites, >> appends and 2> redirects errors.

        Paths are absolute (starting with /) or relative to the current directory; . is the current directory, .. its parent and ~ your home directory. man command opens the manual for any command.`),
      M('Users, Groups and Permissions', 25, 'Ownership, rwx permissions, chmod, chown and sudo.', `
        Linux is multi-user, and permissions protect each user's files and the system.

        Every file has an owner, a group and three permission sets: for the owner (user), the group and others. Each set has read (r), write (w) and execute (x). ls -l shows them as, for example, -rwxr-x---: the owner can read, write and execute; the group can read and execute; others have no access.

        For directories, r lists the contents, w creates or deletes files inside and x allows entering the directory.

        Changing permissions:
        - chmod uses octal numbers where r = 4, w = 2 and x = 1. chmod 755 script.sh gives rwxr-xr-x; chmod 600 key.pem gives rw------- for private keys.
        - Symbolic form also works: chmod u+x script.sh adds execute for the owner.
        - chown alice:developers report.txt changes the owner and group.

        Users and groups are stored in /etc/passwd and /etc/group, and hashed passwords in /etc/shadow. Create users with useradd -m alice, set passwords with passwd and add users to groups with usermod -aG docker alice.

        The root user can do anything, so administrators work as normal users and use sudo for individual privileged commands. sudo logs each use and is configured with visudo.

        Special bits include setuid, which runs a program with its owner's privileges (as passwd does), and the sticky bit on /tmp, which stops users deleting each other's files.`),
      M('Processes and Services', 25, 'Monitoring processes, signals, systemd services and scheduling jobs.', `
        Every running program is a process with a process ID (PID).

        Monitoring:
        - ps aux lists all processes; top and the friendlier htop show live CPU and memory use.
        - free -h shows memory; uptime shows the load average over 1, 5 and 15 minutes. A load average higher than the number of CPU cores means work is queuing.
        - df -h shows disk space per file system and du -sh * shows which directories are large.

        Signals control processes. kill PID sends SIGTERM (15), asking the process to exit cleanly; kill -9 PID sends SIGKILL, which cannot be caught and should be a last resort because the process cannot clean up. Ctrl+C sends SIGINT to the foreground process.

        Jobs: append & to run a command in the background, use jobs, fg and bg to manage them, and nohup or a terminal multiplexer such as tmux to keep work running after you log out.

        Most modern distributions manage services with systemd:
        - systemctl start, stop, restart and status nginx control a service.
        - systemctl enable nginx starts it automatically at boot.
        - journalctl -u nginx --since "1 hour ago" shows its logs.

        Scheduled tasks run with cron: crontab -e edits a user's jobs. The line 0 2 * * * /usr/local/bin/backup.sh runs a backup at 2:00 every day; the five fields are minute, hour, day of month, month and day of week.`),
      M('Package Management and Networking', 25, 'Installing software and configuring and troubleshooting networks.', `
        Package managers install software with its dependencies from trusted repositories and keep it updated.

        - Debian and Ubuntu use apt: sudo apt update refreshes package lists, sudo apt install nginx installs and sudo apt upgrade updates installed packages.
        - Red Hat, Rocky Linux and Fedora use dnf (formerly yum): sudo dnf install httpd.
        - Packages are .deb or .rpm files; always prefer the official repositories over random downloads.

        Networking commands:
        - ip addr shows interfaces and IP addresses; ip route shows the routing table and default gateway.
        - ping tests reachability, traceroute shows the path and dig example.com or nslookup checks DNS resolution.
        - ss -tulpn lists listening ports and the processes that own them (netstat on older systems).
        - curl -I https://example.com fetches HTTP headers to test a web service.

        Configuration: /etc/hosts maps names to addresses locally, /etc/resolv.conf lists DNS servers, and distributions configure interfaces with Netplan or NetworkManager.

        Remote administration uses SSH. Log in with ssh user@server, copy files with scp or rsync, and use key-based authentication (ssh-keygen and ssh-copy-id) instead of passwords.

        A firewall controls traffic: ufw allow 22/tcp on Ubuntu or firewall-cmd on Red Hat systems. Troubleshoot from the bottom up: link, IP address, route, DNS, then the service's port.`),
      M('Shell Scripting and Server Security', 30, 'Automating tasks with Bash scripts and hardening a server.', `
        Shell scripts automate repetitive administration.

        #!/bin/bash
        set -euo pipefail
        BACKUP_DIR="/backups/$(date +%F)"
        mkdir -p "$BACKUP_DIR"
        for db in sales users; do
            pg_dump "$db" > "$BACKUP_DIR/$db.sql"
        done
        echo "Backup finished in $BACKUP_DIR"

        - The shebang line (#!/bin/bash) chooses the interpreter; make the script executable with chmod +x.
        - set -e stops on errors, set -u treats unset variables as errors and set -o pipefail catches failures inside pipelines.
        - Quote variables ("$file") so names with spaces do not break commands.
        - $1, $2 are arguments, $? is the last exit status (0 means success) and $(command) inserts a command's output.
        - Use if [ -f "$file" ]; then … fi for tests and functions for reuse.

        Hardening a server:
        - Keep packages updated, with automatic security updates where suitable.
        - Disable SSH password login and root login in /etc/ssh/sshd_config, and use keys.
        - Open only the ports you need in the firewall, and install fail2ban to block repeated failed logins.
        - Run each service as its own unprivileged user.
        - Review logs in /var/log/auth.log or with journalctl, and keep tested backups offsite.
        - Apply mandatory access control with SELinux or AppArmor.`),
    ],
    [
      Q('The Linux Shell and File System', 'Which directory holds system configuration files?', ['/var', '/etc', '/home', '/tmp'], 1, 'Configuration lives in /etc, e.g. /etc/ssh/sshd_config.'),
      Q('The Linux Shell and File System', 'What does command >> file.txt do?', ['Overwrites file.txt', 'Appends output to file.txt', 'Reads input from file.txt', 'Deletes file.txt'], 1, '> overwrites; >> appends to the end of the file.'),
      Q('Users, Groups and Permissions', 'What permissions does chmod 750 give?', ['rwxr-x---', 'rwxrwxrwx', 'rw-r-----', 'r-xr-x---'], 0, '7 = rwx for owner, 5 = r-x for group, 0 = none for others.'),
      Q('Users, Groups and Permissions', 'Why do administrators use sudo instead of logging in as root?', ['sudo is faster', 'Privilege is used only when needed and every use is logged', 'Root cannot install packages', 'sudo encrypts files'], 1, 'sudo limits exposure and keeps an audit trail.'),
      Q('Processes and Services', 'Which signal does kill -9 send?', ['SIGTERM', 'SIGINT', 'SIGKILL', 'SIGHUP'], 2, 'SIGKILL (9) cannot be caught, so the process cannot clean up.'),
      Q('Processes and Services', 'Which command makes a systemd service start at boot?', ['systemctl start nginx', 'systemctl enable nginx', 'service boot nginx', 'journalctl -u nginx'], 1, 'enable creates the links that start the service at boot.'),
      Q('Package Management and Networking', 'Which command lists listening ports and their processes?', ['ip route', 'ss -tulpn', 'dig', 'df -h'], 1, 'ss -tulpn shows TCP/UDP listening sockets with process names.'),
      Q('Package Management and Networking', 'On Ubuntu, what does sudo apt update do?', ['Upgrades all packages', 'Refreshes the package lists from repositories', 'Updates the kernel only', 'Reboots the server'], 1, 'update refreshes lists; upgrade installs newer versions.'),
      Q('Shell Scripting and Server Security', 'In a Bash script, what does set -e do?', ['Enables echo', 'Stops the script when a command fails', 'Exports all variables', 'Enables debugging output'], 1, 'set -e exits on the first command that returns a non-zero status.'),
      Q('Shell Scripting and Server Security', 'Which is a recommended SSH hardening step?', ['Allow root login with a password', 'Disable password login and use key-based authentication', 'Open port 22 to everyone without a firewall', 'Share one key among all admins'], 1, 'Keys resist brute-force attacks far better than passwords.'),
    ]),

  course('cyber-security-and-ethical-hacking', 'Cyber Security & Ethical Hacking', 'Security', 'Intermediate', 30,
    'Learn how attacks work and how to defend against them: the CIA triad, cryptography, web and network security, and ethical hacking.',
    ['cyber security', 'ethical hacking', 'owasp', 'cryptography', 'penetration testing'],
    [
      M('Security Fundamentals', 25, 'The CIA triad, threats, vulnerabilities and risk.', `
        Information security protects three properties, the CIA triad:
        - Confidentiality: only authorised people can read the data (encryption, access control).
        - Integrity: data is not altered without detection (hashes, digital signatures).
        - Availability: systems and data are there when needed (redundancy, backups, DDoS protection).

        Key terms:
        - A vulnerability is a weakness, such as unpatched software or a weak password.
        - A threat is anything that could exploit it, such as a criminal group or malware.
        - Risk combines the likelihood of a threat exploiting a vulnerability with the impact if it does.
        - A control is a safeguard that reduces risk: preventive (firewalls), detective (intrusion detection) or corrective (backups).

        Authentication proves who you are, authorisation decides what you may do and accounting (auditing) records what you did. Multi-factor authentication combines something you know (a password), something you have (a phone or token) and something you are (a fingerprint).

        Defence in depth layers several independent controls so one failure does not expose everything. Least privilege gives each user and process only the access it needs.

        Common threats include malware (viruses, worms, trojans, ransomware), social engineering and phishing, insider threats and denial-of-service attacks. People are often the weakest link, so security awareness training is as important as technology.`),
      M('Cryptography Essentials', 30, 'Symmetric and asymmetric encryption, hashing, signatures and TLS.', `
        Cryptography protects data in storage and in transit.

        Symmetric encryption uses the same secret key to encrypt and decrypt. AES is the standard and is very fast, which makes it suitable for bulk data. The challenge is sharing the key securely.

        Asymmetric (public-key) encryption uses a key pair. Data encrypted with the public key can be decrypted only with the private key. RSA and elliptic-curve cryptography (ECC) are common; ECC gives similar security with much smaller keys. Asymmetric encryption is slow, so in practice it is used to exchange a symmetric session key.

        Hash functions such as SHA-256 map any input to a fixed-size digest. They are one-way and collision-resistant, and a tiny change in the input changes the digest completely. They verify integrity, such as checking a downloaded file. MD5 and SHA-1 are broken for security purposes.

        Passwords must be stored with slow, salted hashing algorithms (bcrypt, scrypt, Argon2). A unique salt per password defeats precomputed rainbow tables, and slowness makes brute-force guessing expensive.

        A digital signature is created with the sender's private key and verified with their public key, proving authenticity, integrity and non-repudiation. Certificates issued by certificate authorities bind public keys to identities, forming a public key infrastructure (PKI).

        TLS, which secures HTTPS, combines all of these: certificates authenticate the server, a key exchange creates session keys and AES encrypts the traffic.`),
      M('Web Application Security', 30, 'The OWASP Top 10: injection, XSS, broken access control and more.', `
        Web applications are the most common attack surface. The OWASP Top 10 lists the most critical web risks.

        - Injection: untrusted input is interpreted as code. In SQL injection, input such as ' OR '1'='1 changes a query's logic. Prevent it with parameterised queries (prepared statements), never by building SQL from strings.
        - Cross-site scripting (XSS): an attacker's script runs in other users' browsers, stealing sessions or changing pages. Prevent it by encoding output for its context, using frameworks that escape by default and adding a Content Security Policy.
        - Broken access control: users reach data or actions they should not, for example by changing an ID in a URL (an insecure direct object reference). Check authorisation on the server for every request.
        - Cryptographic failures: sensitive data sent without TLS or stored with weak hashing.
        - Cross-site request forgery (CSRF): a malicious site makes a logged-in user's browser send an unwanted request. Prevent it with anti-CSRF tokens and SameSite cookies.
        - Security misconfiguration: default passwords, verbose error messages, unnecessary open services.
        - Vulnerable and outdated components: libraries with known flaws. Scan dependencies regularly.
        - Identification and authentication failures: weak passwords, no rate limiting, session IDs in URLs.

        Validate all input on the server, treat client-side checks as convenience only, and set security headers such as HSTS.`),
      M('Network Security and Defence', 25, 'Firewalls, IDS/IPS, VPNs, common network attacks and monitoring.', `
        Network security controls traffic between systems and detects attacks.

        - Firewalls filter traffic by rules. Packet-filtering firewalls inspect addresses and ports; stateful firewalls track connections; next-generation firewalls inspect applications and content. The default policy should deny everything not explicitly allowed.
        - Intrusion detection systems (IDS) monitor traffic and raise alerts; intrusion prevention systems (IPS) sit inline and block attacks. Detection can be signature-based (known patterns, few false alarms, misses new attacks) or anomaly-based (deviations from normal, catches new attacks, more false alarms).
        - A DMZ (demilitarised zone) places public-facing servers in a separate network segment, so a compromised web server does not expose the internal network.
        - VPNs create encrypted tunnels over untrusted networks, for remote staff or between offices.

        Common network attacks:
        - DoS and DDoS attacks flood a service so legitimate users cannot reach it.
        - Man-in-the-middle attacks intercept traffic, for example through ARP spoofing on a local network or a fake Wi-Fi hotspot.
        - Port scanning maps open services as a first step to attack.

        Security operations centres (SOCs) collect logs into a SIEM (security information and event management) system to correlate events and spot incidents. Zero-trust architecture assumes no network location is trusted by default and verifies every request.`),
      M('Ethical Hacking and Incident Response', 30, 'Penetration testing phases, tools, rules of engagement and responding to incidents.', `
        Ethical hackers find weaknesses before criminals do, with written permission. Testing any system without authorisation is illegal, regardless of intent; in India it can be prosecuted under the IT Act, 2000.

        A penetration test follows phases:
        1. Planning and scoping: agree the targets, timing, methods and rules of engagement in writing.
        2. Reconnaissance: gather information passively (public websites, DNS records, social media) and actively.
        3. Scanning and enumeration: discover hosts, open ports and service versions with tools such as Nmap.
        4. Vulnerability analysis: match the services found to known weaknesses (CVEs), using scanners such as OpenVAS or Nessus.
        5. Exploitation: prove the weakness is real, for example with Metasploit or by hand.
        6. Post-exploitation: assess the impact, such as privilege escalation or access to data.
        7. Reporting: explain each finding with its risk rating, evidence and a clear fix. The report is the real deliverable.

        Test types include black-box (no prior knowledge), white-box (full knowledge, including source code) and grey-box. Bug bounty programmes invite external researchers to report vulnerabilities for rewards.

        When an attack happens, incident response follows a plan: preparation, detection and analysis, containment, eradication, recovery and lessons learned. Preserve evidence for forensic analysis before wiping systems, communicate through agreed channels and meet legal reporting duties, such as reporting cyber incidents to CERT-In in India within the required time.`),
    ],
    [
      Q('Security Fundamentals', 'Which part of the CIA triad does a DDoS attack mainly target?', ['Confidentiality', 'Integrity', 'Availability', 'Authentication'], 2, 'Flooding a service prevents legitimate access, attacking availability.'),
      Q('Security Fundamentals', 'A password plus a one-time code from a phone is an example of…', ['Single sign-on', 'Multi-factor authentication', 'Authorisation', 'Encryption'], 1, 'It combines something you know with something you have.'),
      Q('Cryptography Essentials', 'Why are salts used when hashing passwords?', ['To make hashes shorter', 'To defeat precomputed rainbow-table attacks', 'To allow decryption', 'To speed up login'], 1, 'A unique salt per password makes precomputed tables useless.'),
      Q('Cryptography Essentials', 'A digital signature is created with…', ['The receiver’s public key', 'The sender’s private key', 'A shared symmetric key', 'An MD5 hash only'], 1, 'Only the sender holds the private key; anyone can verify with the public key.'),
      Q('Web Application Security', 'What is the most effective defence against SQL injection?', ['Hiding error messages', 'Parameterised queries (prepared statements)', 'Client-side validation', 'Using HTTPS'], 1, 'Parameters keep data separate from SQL code, so input cannot change the query.'),
      Q('Web Application Security', 'Changing /orders/1001 to /orders/1002 to see someone else’s order exploits…', ['XSS', 'Broken access control', 'CSRF', 'Weak encryption'], 1, 'The server failed to check that the user is authorised for that object.'),
      Q('Network Security and Defence', 'What is the main difference between an IDS and an IPS?', ['An IDS encrypts traffic', 'An IPS sits inline and can block attacks; an IDS only alerts', 'An IPS is only for email', 'They are identical'], 1, 'An IPS actively prevents; an IDS detects and alerts.'),
      Q('Network Security and Defence', 'Why place public web servers in a DMZ?', ['To speed them up', 'To isolate them so a compromise does not expose the internal network', 'To avoid using firewalls', 'To hide them from users'], 1, 'Segmentation limits how far an attacker can move.'),
      Q('Ethical Hacking and Incident Response', 'What must an ethical hacker have before testing a system?', ['A fast computer', 'Written authorisation defining the scope', 'A bug bounty account', 'Root access'], 1, 'Testing without permission is illegal; scope and rules of engagement must be agreed in writing.'),
      Q('Ethical Hacking and Incident Response', 'Which tool is most commonly used for port scanning?', ['Wireshark', 'Nmap', 'Excel', 'Git'], 1, 'Nmap discovers hosts, open ports and service versions.'),
    ]),

  course('mobile-app-development', 'Mobile App Development', 'Mobile', 'Intermediate', 30,
    'Design and build mobile apps: platforms, UI, app life cycle, data and APIs, and publishing to app stores.',
    ['android', 'ios', 'flutter', 'react native', 'kotlin'],
    [
      M('Mobile Platforms and Approaches', 25, 'Native, cross-platform and web approaches to building apps.', `
        Two platforms dominate mobile. Android, developed by Google, has the largest global share and is especially dominant in India; iOS, by Apple, has a large share in some markets and often higher spending per user.

        Approaches to building apps:
        - Native development uses each platform's own language and tools: Kotlin (or Java) with Android Studio for Android, and Swift with Xcode for iOS. It gives the best performance and full access to device features, but needs two codebases.
        - Cross-platform frameworks share one codebase across both platforms. Flutter uses Dart and draws its own widgets with its own rendering engine, so the UI looks identical everywhere. React Native uses JavaScript and React and maps components to native UI elements. Kotlin Multiplatform shares business logic while keeping native UIs.
        - Progressive Web Apps (PWAs) are websites that can be installed, work offline with service workers and send notifications, with no app store needed, but they have more limited device access, especially on iOS.

        Choose based on team skills, performance needs, budget, time to market and how deeply the app uses platform features such as Bluetooth or background processing.

        Mobile constraints shape every decision: small screens, touch input, limited battery and memory, unreliable networks and a huge variety of devices and screen sizes, particularly on Android.`),
      M('UI Design for Mobile', 25, 'Layouts, navigation patterns, touch targets and accessibility.', `
        Mobile UI must work on small screens, with fingers, often one-handed and on the move.

        Follow the platform guidelines: Material Design for Android and the Human Interface Guidelines for iOS. Users expect familiar patterns, such as the back gesture on Android.

        Layout:
        - Build responsive layouts that adapt to screen sizes, orientations and foldables, using flexible constraints instead of fixed pixel positions.
        - Use density-independent units (dp on Android, points on iOS) so elements have the same physical size on different screens.
        - Respect safe areas around notches and system bars.

        Navigation patterns:
        - A bottom navigation bar for three to five top-level destinations;
        - stack navigation that pushes screens forward and pops back;
        - tabs for related views, and a navigation drawer for many destinations.

        Touch and feedback:
        - Make touch targets at least 48 × 48 dp (44 × 44 points on iOS).
        - Give instant feedback on taps, and show progress for anything that takes time.
        - Place primary actions within thumb reach.

        Accessibility: support dynamic text sizes, keep contrast high, label icons for screen readers (TalkBack and VoiceOver) and never use colour alone to convey meaning. Design for slow networks with skeleton screens and offline states, and localise text, including Indian languages, which can be longer or need different scripts.`),
      M('App Architecture and Life Cycle', 30, 'Activities, components, the life cycle, state and architecture patterns.', `
        Mobile operating systems control app life cycles tightly to save battery and memory: they pause, stop and even kill apps in the background.

        On Android, an Activity (or a screen in a modern single-activity app) moves through life-cycle callbacks: onCreate, onStart, onResume (in the foreground and interactive), onPause, onStop and onDestroy. Rotating the screen recreates the activity by default, so state held only in the activity is lost unless saved. iOS has a similar life cycle for scenes and view controllers.

        Other Android components:
        - Services run work without a UI; long-running background work should use WorkManager, which respects battery optimisations.
        - Broadcast receivers respond to system events, such as low battery.
        - Content providers share data between apps.
        - Intents start activities and pass messages; implicit intents let other apps handle actions, such as sharing.

        Architecture patterns separate the UI from logic so the app is testable and survives life-cycle changes:
        - MVVM (Model–View–ViewModel) is the recommended Android pattern. A ViewModel holds UI state and survives configuration changes, and the UI observes it.
        - Declarative UI toolkits (Jetpack Compose, SwiftUI, Flutter) describe the UI as a function of state and redraw automatically when the state changes.
        - Repositories hide whether data comes from the network or a local cache.`),
      M('Data Storage and Networking', 25, 'Local storage options, calling REST APIs and working offline.', `
        Apps store data locally and synchronise with servers.

        Local storage options:
        - Key–value preferences (DataStore on Android, UserDefaults on iOS) for small settings such as the selected theme.
        - A local database for structured data: Room (an abstraction over SQLite) on Android, Core Data or SwiftData on iOS, and sqflite or Hive in Flutter.
        - Files for images and documents, in the app's private storage.
        - Secure storage (Android Keystore, iOS Keychain) for tokens and secrets. Never store passwords or tokens in plain preferences.

        Networking:
        - Apps call REST or GraphQL APIs over HTTPS with libraries such as Retrofit and OkHttp (Android), URLSession (iOS), or Dio and http (Flutter). JSON responses are parsed into model objects.
        - Network calls must never run on the main (UI) thread, or the app freezes; Android throws NetworkOnMainThreadException. Use coroutines, async/await or futures.
        - Handle errors and timeouts, show loading states and retry with backoff.

        Offline-first design reads from the local database and syncs with the server when the network is available, so the app stays usable on a train or in an area with weak signal. Caching images and responses also saves users' mobile data.

        Push notifications are delivered through Firebase Cloud Messaging and the Apple Push Notification service.`),
      M('Testing, Performance and Publishing', 25, 'Testing on devices, optimising performance and releasing to app stores.', `
        Quality on mobile means working across many devices, OS versions and network conditions.

        Testing:
        - Unit tests check logic such as ViewModels and repositories.
        - UI tests (Espresso, XCUITest, Flutter integration tests) automate taps and check screens.
        - Test on real devices as well as emulators, including low-end phones with little memory, and on slow or flaky networks.
        - Beta testing through Google Play testing tracks or Apple's TestFlight gathers feedback before launch.

        Performance:
        - Aim for smooth 60 fps scrolling by keeping heavy work off the main thread and keeping layouts simple.
        - Reduce app size and start-up time, because large apps are uninstalled more often.
        - Profile memory to find leaks, and watch battery use from GPS, wake locks and frequent network polling.
        - Use crash reporting and analytics (Firebase Crashlytics) to find problems in the field.

        Publishing:
        - Android apps are signed and uploaded as Android App Bundles to the Google Play Console; iOS apps are signed with certificates and provisioning profiles and submitted through App Store Connect for Apple's review.
        - Prepare store listings with screenshots, descriptions, a privacy policy and data-safety disclosures, and request only the permissions you really need.
        - Use staged rollouts and monitor crash rates before releasing to everyone.`),
    ],
    [
      Q('Mobile Platforms and Approaches', 'Which framework draws its own widgets with its own rendering engine?', ['React Native', 'Flutter', 'Native Android', 'PWA'], 1, 'Flutter renders every widget itself, so the UI looks identical on all platforms.'),
      Q('Mobile Platforms and Approaches', 'What is the main drawback of fully native development for both platforms?', ['Poor performance', 'Two separate codebases to build and maintain', 'No access to the camera', 'No app store support'], 1, 'Native means Kotlin for Android and Swift for iOS, written separately.'),
      Q('UI Design for Mobile', 'What is the recommended minimum touch target size on Android?', ['24 × 24 dp', '32 × 32 dp', '48 × 48 dp', '96 × 96 dp'], 2, 'Material Design recommends at least 48 × 48 dp for comfortable tapping.'),
      Q('UI Design for Mobile', 'Why use density-independent pixels (dp)?', ['They load faster', 'Elements keep the same physical size on screens of different densities', 'They are required for colour', 'They save battery'], 1, 'dp scale with screen density so a button is the same physical size everywhere.'),
      Q('App Architecture and Life Cycle', 'What happens to an Android activity by default when the screen rotates?', ['Nothing', 'It is destroyed and recreated', 'The app closes', 'It is paused forever'], 1, 'A configuration change recreates the activity, so state must be preserved, e.g. in a ViewModel.'),
      Q('App Architecture and Life Cycle', 'Which component survives configuration changes and holds UI state in MVVM?', ['Activity', 'ViewModel', 'Intent', 'BroadcastReceiver'], 1, 'The ViewModel outlives activity recreation, keeping state safe.'),
      Q('Data Storage and Networking', 'Where should an app store an authentication token?', ['Plain shared preferences', 'Secure storage such as Android Keystore or iOS Keychain', 'A public file', 'In the app’s source code'], 1, 'Secure hardware-backed storage protects secrets.'),
      Q('Data Storage and Networking', 'Why must network calls not run on the main thread?', ['They cost more data', 'The UI would freeze while waiting', 'HTTPS needs a background thread', 'They are slower there'], 1, 'Blocking the UI thread makes the app unresponsive; Android forbids it.'),
      Q('Testing, Performance and Publishing', 'Which service distributes iOS beta builds to testers?', ['Google Play Console', 'TestFlight', 'Crashlytics', 'Xcode Cloud only'], 1, 'TestFlight is Apple’s beta testing service.'),
      Q('Testing, Performance and Publishing', 'What is a staged rollout?', ['Releasing to a percentage of users first and expanding gradually', 'Releasing only on weekends', 'Testing in an emulator', 'Publishing a website'], 0, 'Staged rollouts limit the impact of bugs found after release.'),
    ]),

  course('full-stack-development-mern', 'Full Stack Development (MERN)', 'Web Development', 'Intermediate', 36,
    'Build complete web applications with MongoDB, Express, React and Node.js, from REST APIs to deployment.',
    ['mern', 'react', 'node.js', 'express', 'mongodb'],
    [
      M('Modern JavaScript for Full Stack', 25, 'ES modules, async/await, destructuring and other essentials.', `
        MERN uses JavaScript on both the client and the server, so modern JavaScript is the foundation.

        - let and const replace var. const prevents reassignment, but objects declared with const can still be changed.
        - Arrow functions (x => x * 2) are concise and keep the surrounding this.
        - Destructuring unpacks values: const { name, email } = user; and const [first, ...rest] = list.
        - The spread operator copies and merges: const updated = { ...user, name: "Asha" }. React relies on this for immutable updates.
        - Template literals build strings: \`Hello, \${name}\`.
        - ES modules use import and export, with each file its own module.
        - Optional chaining (user?.address?.city) and nullish coalescing (value ?? "default") avoid crashes on missing data.

        JavaScript runs on a single thread with an event loop, so slow work such as network or database calls must be asynchronous. A Promise represents a value that will arrive later; async functions with await make asynchronous code read like ordinary code:

        async function loadCourses() {
          const res = await fetch("/api/courses");
          if (!res.ok) throw new Error("Failed to load");
          return res.json();
        }

        Wrap awaits in try/catch to handle errors, and use Promise.all to run independent requests in parallel instead of one after another.`),
      M('Node.js and Express APIs', 30, 'Building REST APIs with routes, middleware and error handling.', `
        Node.js runs JavaScript on the server. Its non-blocking I/O model handles many simultaneous connections efficiently, which suits APIs. npm installs packages listed in package.json.

        Express is a minimal web framework for Node:

        import express from "express";
        const app = express();
        app.use(express.json());
        app.get("/api/courses/:slug", async (req, res) => {
          const course = await Course.findOne({ slug: req.params.slug });
          if (!course) return res.status(404).json({ error: "Not found" });
          res.json(course);
        });
        app.listen(5000);

        - Routes map an HTTP method and path to a handler. Route parameters come from req.params, query strings from req.query and JSON bodies from req.body.
        - Middleware functions run in order for each request. They can parse bodies, log requests, check authentication or handle errors, and call next() to continue.
        - Error-handling middleware takes four arguments (err, req, res, next) and turns errors into consistent JSON responses.

        REST conventions: use nouns for resources (/api/courses), HTTP methods for actions (GET reads, POST creates, PUT or PATCH updates, DELETE removes) and correct status codes (201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found).

        Validate every input on the server, keep secrets in environment variables and organise code into routes, controllers and services as the API grows.`),
      M('MongoDB and Mongoose', 30, 'Documents, schemas, queries, relationships and indexes.', `
        MongoDB is a document database. It stores JSON-like documents (BSON) in collections, and documents in one collection can have different fields, which makes changing requirements easy.

        Mongoose adds schemas and models on top of MongoDB in Node.js:

        const courseSchema = new mongoose.Schema({
          title: { type: String, required: true },
          slug: { type: String, unique: true },
          level: { type: String, enum: ["Beginner", "Intermediate", "Advanced"] },
        });
        const Course = mongoose.model("Course", courseSchema);

        - Create with Course.create(data), read with find, findOne and findById, update with updateOne or findOneAndUpdate, and delete with deleteOne.
        - Query operators filter documents: { marks: { $gte: 60 } }, { tags: { $in: ["web", "js"] } }.
        - Update operators change parts of a document atomically: $set, $inc and $push.
        - The aggregation pipeline ($match, $group, $sort, $lookup) computes reports such as average marks per course.

        Relationships are modelled by embedding (putting related data inside the document, best when it is read together and bounded in size) or by referencing (storing an ObjectId and loading it with populate, best for large or shared data).

        Indexes make queries fast, and unique indexes enforce rules such as one account per email even when two requests arrive at the same moment.`),
      M('React Front End', 30, 'Components, props, state, effects and talking to an API.', `
        React builds user interfaces from components: functions that return JSX describing what to show.

        function CourseCard({ course, onRegister }) {
          return (
            <article>
              <h3>{course.title}</h3>
              <button onClick={() => onRegister(course.slug)}>Register</button>
            </article>
          );
        }

        - Props pass data from a parent to a child and are read-only.
        - State holds data that changes over time: const [query, setQuery] = useState(""). Calling the setter re-renders the component. Never mutate state directly; create new objects or arrays.
        - useEffect runs side effects after render, such as fetching data or subscribing to events, and its cleanup function undoes them.
        - Lists need a stable key prop so React can track items between renders.
        - Lifting state up moves shared state to the nearest common parent; context shares values such as the logged-in user across many components without passing props through every level.

        Fetching data typically tracks three states, loading, error and data, so the UI can show a spinner, a message or the content.

        React Router maps URLs to components for single-page applications. Vite provides a fast development server and an optimised production build, and its proxy setting forwards /api requests to the Express server during development.`),
      M('Authentication and Deployment', 30, 'Secure login with hashing and JWTs, and shipping the app.', `
        Most applications need users to sign up and log in securely.

        - Never store plain passwords. Hash them with bcrypt or Argon2, which are slow and salted, and compare hashes at login.
        - After login, the server issues a session. A JSON Web Token (JWT) is a signed token containing claims such as the user ID; the server verifies the signature on each request.
        - Store the token in an httpOnly cookie, which page scripts cannot read, so a cross-site scripting bug cannot steal it. Add SameSite and Secure flags.
        - Protect routes with middleware that checks the token and loads the user, and check authorisation (is this user allowed to do this?) on the server for every request.
        - Rate-limit login attempts and give the same error for a wrong email or a wrong password, so attackers cannot discover which accounts exist.

        Deployment:
        - Build the React app into static files (npm run build) and serve them from a CDN or static host such as Vercel, Netlify or the Express server itself.
        - Run the Node API on a platform such as Render, Railway or a cloud VM, managed by a process manager or a container.
        - Use a managed database such as MongoDB Atlas, restricted by network access rules.
        - Configure everything with environment variables (database URL, JWT secret), enable HTTPS, and set CORS to allow only your front-end origin.`),
    ],
    [
      Q('Modern JavaScript for Full Stack', 'What does const prevent?', ['Changing an object’s properties', 'Reassigning the variable', 'Using the variable in functions', 'Exporting the variable'], 1, 'const blocks reassignment; the object it refers to can still be mutated.'),
      Q('Modern JavaScript for Full Stack', 'How do you run two independent API requests in parallel?', ['await them one after another', 'Promise.all([a(), b()])', 'setTimeout', 'A for loop with await'], 1, 'Promise.all starts both at once and waits for both to finish.'),
      Q('Node.js and Express APIs', 'Where does Express put the value of :slug in /api/courses/:slug?', ['req.query', 'req.body', 'req.params', 'res.locals'], 2, 'Route parameters are available on req.params.'),
      Q('Node.js and Express APIs', 'Which status code should a successful POST that creates a resource return?', ['200', '201', '204', '302'], 1, '201 Created signals that a new resource was made.'),
      Q('MongoDB and Mongoose', 'Which update operator increments a numeric field atomically?', ['$set', '$push', '$inc', '$match'], 2, '$inc adds to a number in one atomic operation.'),
      Q('MongoDB and Mongoose', 'When is referencing better than embedding in MongoDB?', ['For small data always read together', 'For large or shared data such as users referenced by many orders', 'Never', 'Only for numbers'], 1, 'References avoid unbounded document growth and duplication of shared data.'),
      Q('React Front End', 'Why should you never mutate React state directly?', ['It throws an error', 'React may not detect the change and re-render', 'It deletes the component', 'It is slower'], 1, 'React compares references; creating new objects signals a change.'),
      Q('React Front End', 'What is the purpose of the key prop in lists?', ['Styling', 'Helping React track items between renders', 'Security', 'Sorting the list'], 1, 'Stable keys let React update the right list items efficiently.'),
      Q('Authentication and Deployment', 'Why store a JWT in an httpOnly cookie rather than localStorage?', ['Cookies are larger', 'Page scripts cannot read httpOnly cookies, so XSS cannot steal the token', 'localStorage is slower', 'JWTs cannot be stored in localStorage'], 1, 'httpOnly keeps the token out of reach of injected JavaScript.'),
      Q('Authentication and Deployment', 'Why give the same error for a wrong email and a wrong password?', ['It is simpler to code', 'It avoids revealing which accounts exist', 'It is required by HTTP', 'It speeds up login'], 1, 'Different messages let attackers enumerate registered emails.'),
    ]),

  course('internet-of-things', 'Internet of Things', 'IoT', 'Intermediate', 28,
    'Connect sensors and devices to the cloud: IoT architecture, hardware, protocols, data platforms and security.',
    ['iot', 'sensors', 'mqtt', 'arduino', 'esp32'],
    [
      M('IoT Architecture', 25, 'The layers of an IoT system and where computing happens.', `
        The Internet of Things (IoT) connects physical objects, from soil-moisture sensors to factory machines, to networks so they can report data and be controlled remotely.

        A common reference architecture has layers:
        - Perception (device) layer: sensors measure the world (temperature, motion, current) and actuators change it (relays, motors, valves).
        - Network layer: transports data using Wi-Fi, Bluetooth Low Energy, Zigbee, LoRaWAN, NB-IoT or cellular networks.
        - Middleware or processing layer: gateways and cloud platforms ingest, store and process data.
        - Application layer: dashboards, alerts, analytics and mobile apps that users interact with.

        Where processing happens matters:
        - Cloud computing gives virtually unlimited storage and analytics, but adds latency and depends on connectivity.
        - Edge computing processes data on or near the device. It reduces latency and bandwidth, keeps working offline and protects privacy. A camera that detects people locally and sends only counts is using the edge.
        - Fog computing places intermediate processing in gateways or local servers between the edge and the cloud.

        Real deployments include smart agriculture (automatic irrigation based on soil moisture), smart meters, industrial predictive maintenance (vibration sensors on motors), connected healthcare and smart city lighting and traffic. Design for constrained devices: limited memory, processing power and battery life.`),
      M('Sensors, Actuators and Microcontrollers', 30, 'Common sensors and the boards that read them.', `
        Sensors convert physical quantities into electrical signals.

        - Analog sensors produce a varying voltage, such as a light-dependent resistor or an LM35 temperature sensor. A microcontroller reads them with an analog-to-digital converter (ADC). A 10-bit ADC gives values from 0 to 1023, and a 12-bit ADC 0 to 4095.
        - Digital sensors communicate over buses: DHT22 for temperature and humidity, BMP280 for pressure, MPU6050 for acceleration and rotation. Buses include I2C (two wires, many devices with addresses), SPI (fast, with a chip-select line per device) and UART (serial).
        - Other common sensors: PIR motion detectors, ultrasonic distance sensors (HC-SR04), soil-moisture probes and current sensors.

        Actuators act on the world: relays switch mains appliances, servo motors move to precise angles, DC motors are driven through motor drivers, and PWM (pulse-width modulation) controls LED brightness or motor speed.

        Boards:
        - Arduino (ATmega microcontrollers) is simple and real-time, ideal for learning and for reading sensors.
        - ESP8266 and ESP32 add built-in Wi-Fi (and Bluetooth on ESP32) at very low cost, making them the most popular IoT boards.
        - Raspberry Pi is a full Linux computer, suited to gateways, cameras and edge processing.

        Microcontroller programs typically have a setup() function that runs once and a loop() function that runs repeatedly. Power design matters: deep-sleep modes let battery devices last months.`),
      M('IoT Communication Protocols', 30, 'MQTT, CoAP, HTTP and wireless technologies compared.', `
        IoT devices need lightweight protocols that work on constrained hardware and unreliable networks.

        MQTT is the most widely used IoT messaging protocol. It uses publish/subscribe over TCP:
        - Devices publish messages to topics such as farm/field1/soil-moisture, and other clients subscribe to the topics they care about. A broker (Mosquitto, HiveMQ, AWS IoT Core) routes messages, so publishers and subscribers never need to know each other.
        - Wildcards subscribe to many topics: + matches one level and # matches all remaining levels.
        - Quality of service levels: QoS 0 (at most once), QoS 1 (at least once, possible duplicates) and QoS 2 (exactly once, the most overhead).
        - Retained messages give new subscribers the last known value, and the Last Will message announces when a device disconnects unexpectedly.

        CoAP is a REST-like protocol over UDP for very constrained devices, with GET, POST, PUT and DELETE methods and small binary headers. HTTP is simple and universal but heavier.

        Wireless technologies trade range, power and data rate:
        - Wi-Fi: high data rate, high power, short range.
        - Bluetooth Low Energy: very low power, short range, for wearables.
        - Zigbee: low power mesh networks for home automation.
        - LoRaWAN: kilometres of range at very low power and low data rates, for agriculture and smart cities.
        - NB-IoT and LTE-M: cellular IoT with wide coverage.`),
      M('IoT Data and Cloud Platforms', 25, 'Ingesting, storing, analysing and acting on device data.', `
        A fleet of devices produces continuous streams of time-stamped data that must be collected and turned into action.

        Cloud IoT platforms such as AWS IoT Core, Azure IoT Hub and ThingsBoard provide:
        - secure device connectivity and authentication, usually with X.509 certificates per device;
        - a device registry and device shadows (or twins), which store a device's last reported state and the desired state, so apps can read status or queue commands even while the device is offline;
        - rules engines that route messages to storage, functions or alerts;
        - over-the-air (OTA) firmware updates.

        Storage: time-series databases such as InfluxDB and TimescaleDB are optimised for writing and querying timestamped readings, with downsampling and retention policies that keep recent data at full detail and older data as averages.

        Processing and visualisation:
        - Stream processing raises alerts in real time, for example when a cold-storage temperature exceeds 8 °C.
        - Dashboards (Grafana, Node-RED, platform dashboards) show live and historical data.
        - Analytics and machine learning find patterns, such as predicting machine failure from vibration trends (predictive maintenance), which avoids costly downtime.

        Design data carefully: include device IDs, timestamps in UTC and units; filter or aggregate at the edge to save bandwidth; and handle missing or out-of-order readings, which are normal in the field.`),
      M('IoT Security and Privacy', 25, 'Why IoT devices are attacked and how to protect them.', `
        IoT devices are attractive targets: they are numerous, often poorly secured, rarely updated and connected to the physical world.

        The Mirai botnet in 2016 showed the danger. It infected hundreds of thousands of cameras and routers that still used default passwords and used them to launch some of the largest DDoS attacks ever recorded.

        Common weaknesses:
        - default or hard-coded credentials;
        - unencrypted communication that can be sniffed or altered;
        - no secure update mechanism, so known flaws are never fixed;
        - unnecessary open services such as Telnet;
        - physical access to debug ports such as UART or JTAG.

        Good practice:
        - Give every device a unique identity and credentials, ideally a certificate, and never ship a shared default password.
        - Encrypt all communication with TLS (MQTT over TLS on port 8883).
        - Sign firmware and support secure over-the-air updates, with secure boot so the device runs only trusted code.
        - Apply least privilege: a device should publish and subscribe only to its own topics.
        - Segment IoT devices onto a separate network from critical systems.
        - Monitor for unusual behaviour, such as a sensor suddenly sending large volumes of traffic.

        Privacy matters too. Smart meters, cameras and wearables can reveal daily routines and health information, so collect only the data needed, anonymise it where possible and follow data protection law, such as India's Digital Personal Data Protection Act, 2023.`),
    ],
    [
      Q('IoT Architecture', 'Processing camera video on the device and sending only people counts is an example of…', ['Cloud computing', 'Edge computing', 'Batch processing', 'Mainframe computing'], 1, 'Edge computing processes data locally, cutting latency and bandwidth.'),
      Q('IoT Architecture', 'Which layer contains sensors and actuators?', ['Application layer', 'Perception (device) layer', 'Network layer', 'Business layer'], 1, 'The perception layer senses and acts on the physical world.'),
      Q('Sensors, Actuators and Microcontrollers', 'What is the value range of a 10-bit ADC?', ['0–255', '0–1023', '0–4095', '0–65535'], 1, '2¹⁰ = 1024 levels, from 0 to 1023.'),
      Q('Sensors, Actuators and Microcontrollers', 'Why is the ESP32 popular for IoT projects?', ['It runs Windows', 'It has built-in Wi-Fi and Bluetooth at low cost', 'It has no GPIO pins', 'It needs no power'], 1, 'Integrated wireless connectivity at a low price makes it ideal for connected devices.'),
      Q('IoT Communication Protocols', 'In MQTT, what does the broker do?', ['Measures temperature', 'Routes published messages to subscribers of each topic', 'Stores firmware', 'Encrypts the device'], 1, 'The broker decouples publishers from subscribers by routing messages on topics.'),
      Q('IoT Communication Protocols', 'Which technology gives kilometres of range at very low power for farm sensors?', ['Wi-Fi', 'Bluetooth Low Energy', 'LoRaWAN', 'USB'], 2, 'LoRaWAN trades data rate for long range and low power.'),
      Q('IoT Data and Cloud Platforms', 'What is a device shadow (or twin)?', ['A backup battery', 'A stored copy of a device’s reported and desired state', 'A second sensor', 'A firewall rule'], 1, 'Apps can read status and queue commands even while the device is offline.'),
      Q('IoT Data and Cloud Platforms', 'Which database type is optimised for timestamped sensor readings?', ['Graph database', 'Time-series database', 'Document store only', 'Spreadsheet'], 1, 'Time-series databases like InfluxDB efficiently write and query readings over time.'),
      Q('IoT Security and Privacy', 'What weakness did the Mirai botnet mainly exploit?', ['Quantum attacks', 'Default passwords on IoT devices', 'Broken TLS certificates', 'Database injection'], 1, 'Mirai logged into devices using factory-default credentials.'),
      Q('IoT Security and Privacy', 'Which practice ensures a device only runs trusted firmware?', ['Default passwords', 'Signed firmware with secure boot', 'Open Telnet access', 'Shared credentials'], 1, 'Secure boot verifies firmware signatures before running it.'),
    ]),

  course('blockchain-fundamentals', 'Blockchain Fundamentals', 'Blockchain', 'Intermediate', 24,
    'Understand how blockchains work: hashing and blocks, consensus, smart contracts, tokens and real-world applications.',
    ['blockchain', 'ethereum', 'smart contracts', 'consensus', 'cryptocurrency'],
    [
      M('How a Blockchain Works', 25, 'Blocks, hashes, chaining and decentralisation.', `
        A blockchain is a shared, append-only ledger that is copied across many computers (nodes) and kept in sync without a central authority.

        Transactions are grouped into blocks. Each block contains:
        - a list of transactions;
        - a timestamp;
        - the cryptographic hash of the previous block;
        - a Merkle root, a single hash that summarises all the transactions in the block.

        Because each block includes the previous block's hash, the blocks form a chain. Changing an old transaction would change that block's hash, which breaks the link to every later block. An attacker would have to redo all the following blocks faster than the rest of the network, which is computationally infeasible on a large network. This is what makes a blockchain tamper-evident.

        A Merkle tree hashes transactions in pairs up to the root, so a light client can prove a transaction is in a block with only a few hashes instead of downloading every transaction.

        Users control accounts with public–private key pairs. Transactions are signed with the private key, and anyone can verify the signature with the public key. Losing the private key means losing access permanently, because there is no password reset.

        Blockchains can be public and permissionless (Bitcoin, Ethereum: anyone can join) or permissioned (Hyperledger Fabric: known members, used by businesses).`),
      M('Consensus Mechanisms', 25, 'Proof of work, proof of stake and permissioned consensus.', `
        Without a central authority, nodes need a way to agree which block comes next. This is the job of the consensus mechanism, which must also prevent double-spending, where the same coin is spent twice.

        Proof of Work (PoW), used by Bitcoin:
        - Miners compete to find a nonce that makes the block's hash fall below a target value, which can only be done by trying huge numbers of guesses.
        - The first to succeed broadcasts the block and earns the block reward and fees. Others verify it instantly by hashing once.
        - The difficulty adjusts so blocks arrive about every 10 minutes on Bitcoin.
        - Rewriting history would require controlling more than half of the network's computing power (a 51% attack).
        - PoW is very secure but consumes enormous amounts of electricity.

        Proof of Stake (PoS), used by Ethereum since 2022:
        - Validators lock up (stake) cryptocurrency and are chosen to propose and attest to blocks.
        - Dishonest validators lose part of their stake (slashing).
        - PoS uses over 99% less energy than PoW.

        Permissioned blockchains, where participants are known, use classic fault-tolerant algorithms such as PBFT or Raft, which are much faster and give immediate finality.

        Finality matters: in PoW, a block becomes safer as more blocks are added after it, so exchanges wait for several confirmations.`),
      M('Smart Contracts and Ethereum', 30, 'Programmable blockchains, Solidity, gas and decentralised apps.', `
        Ethereum extends the blockchain idea from moving money to running programs. A smart contract is code stored on the blockchain that runs exactly as written when called, with no one able to stop or change it.

        - Contracts are usually written in Solidity and compiled to bytecode for the Ethereum Virtual Machine (EVM), which every node runs to verify results.
        - Every operation costs gas, paid in ether (ETH). Gas prevents infinite loops and spam and pays validators. A transaction that runs out of gas fails, but its fees are still paid.
        - Contracts hold state (balances, records) and expose functions that users or other contracts can call.

        A simple escrow contract might hold a buyer's payment and release it to the seller only when delivery is confirmed, without either party trusting the other or a middleman.

        Decentralised applications (dApps) combine a web front end with smart contracts as the back end; users connect through wallets such as MetaMask.

        Smart contracts are hard to get right because deployed code is immutable and controls real money. Famous failures include the 2016 DAO hack, caused by a reentrancy bug in which a contract was called back before it updated its balance. Good practice includes audits, well-tested libraries such as OpenZeppelin, the checks-effects-interactions pattern and testing on test networks before deploying to the main network.`),
      M('Tokens, DeFi and NFTs', 25, 'Fungible and non-fungible tokens and decentralised finance.', `
        Smart contracts can create tokens that represent value or ownership.

        - Fungible tokens are interchangeable, like rupees: any unit equals any other. On Ethereum they follow the ERC-20 standard, which defines functions such as transfer and balanceOf so wallets and exchanges can support any token.
        - Stablecoins are tokens designed to hold a steady value, usually pegged to a currency such as the US dollar, backed by reserves or by algorithms.
        - Non-fungible tokens (NFTs) are unique, following standards such as ERC-721. Each represents ownership of a specific item, such as a digital artwork, a game item or a ticket. The NFT usually points to a file stored elsewhere; the token proves ownership of the record, not copyright in the content.

        Decentralised finance (DeFi) rebuilds financial services as smart contracts:
        - decentralised exchanges with automated market makers that price assets with formulas instead of order books;
        - lending protocols where users deposit collateral to borrow;
        - yield farming that rewards users for providing liquidity.

        DeFi is open to anyone with a wallet and runs around the clock, but it carries serious risks: smart-contract bugs, price manipulation, extreme volatility, scams and changing regulation. In India, income from virtual digital assets is taxed at 30% with 1% tax deducted at source on transfers, so legal and tax rules must be considered alongside the technology.`),
      M('Blockchain Applications and Limits', 25, 'Where blockchain helps, where it does not, and the scalability trilemma.', `
        Blockchain is useful when several parties who do not fully trust each other need a shared, tamper-evident record without a single owner.

        Real applications:
        - Supply chain traceability: recording each step of a product's journey, such as food from farm to shop, so its origin can be verified.
        - Cross-border payments and remittances that settle faster than traditional correspondent banking.
        - Digital identity and verifiable credentials, such as tamper-proof academic certificates.
        - Land and property records that reduce fraud and disputes.
        - Trade finance between banks, importers and exporters.

        When not to use a blockchain: if one trusted organisation controls the data, if records must be edited or deleted (for example under privacy laws), or if high speed and low cost matter most, an ordinary database is simpler, faster and cheaper.

        The scalability trilemma says it is hard to achieve decentralisation, security and scalability all at once. Bitcoin processes roughly 7 transactions per second and Ethereum's base layer a few dozen, compared with thousands for card networks.

        Solutions include layer-2 networks that process transactions off the main chain and settle in batches (the Lightning Network for Bitcoin; optimistic and zero-knowledge rollups for Ethereum) and sharding.

        Other challenges are user experience (managing keys), irreversible mistakes, energy use in proof of work, and the oracle problem: smart contracts cannot verify real-world data by themselves.`),
    ],
    [
      Q('How a Blockchain Works', 'Why does changing an old transaction break the blockchain?', ['Transactions are encrypted', 'Each block stores the previous block’s hash, so later links no longer match', 'Blocks expire', 'Nodes delete it'], 1, 'Altering data changes the block hash, breaking every later block’s reference.'),
      Q('How a Blockchain Works', 'What does a Merkle root summarise?', ['All blocks in the chain', 'All transactions in one block', 'All user accounts', 'The mining difficulty'], 1, 'The Merkle root is a single hash of every transaction in the block.'),
      Q('Consensus Mechanisms', 'In proof of work, what are miners searching for?', ['A private key', 'A nonce that makes the block hash fall below a target', 'The longest transaction', 'A validator stake'], 1, 'Finding such a nonce requires enormous numbers of guesses; verifying it takes one hash.'),
      Q('Consensus Mechanisms', 'What is the main advantage of proof of stake over proof of work?', ['More mining hardware', 'Far lower energy consumption', 'No validators', 'Faster hashing'], 1, 'Ethereum’s move to PoS cut its energy use by over 99%.'),
      Q('Smart Contracts and Ethereum', 'What is gas in Ethereum?', ['A cryptocurrency exchange', 'The fee unit for computation that prevents infinite loops and spam', 'A wallet', 'A consensus algorithm'], 1, 'Every EVM operation costs gas, paid in ETH.'),
      Q('Smart Contracts and Ethereum', 'The 2016 DAO hack exploited which kind of bug?', ['SQL injection', 'Reentrancy', 'Buffer overflow', 'Weak passwords'], 1, 'The contract was called back before updating balances, letting funds be withdrawn repeatedly.'),
      Q('Tokens, DeFi and NFTs', 'Which Ethereum standard defines fungible tokens?', ['ERC-721', 'ERC-20', 'BIP-32', 'HTTP/2'], 1, 'ERC-20 standardises interchangeable tokens.'),
      Q('Tokens, DeFi and NFTs', 'What does owning an NFT usually prove?', ['Copyright in the artwork', 'Ownership of a unique token record on the blockchain', 'That the file cannot be copied', 'A bank balance'], 1, 'The token records ownership of the item’s record; copyright is separate.'),
      Q('Blockchain Applications and Limits', 'When is an ordinary database better than a blockchain?', ['When many untrusting parties share records', 'When one trusted organisation controls the data and needs speed and editing', 'For cross-border payments', 'For supply chains with many companies'], 1, 'Without a trust problem between parties, a database is simpler and faster.'),
      Q('Blockchain Applications and Limits', 'What do layer-2 rollups mainly improve?', ['Decentralisation', 'Scalability by processing transactions off-chain and settling in batches', 'Mining rewards', 'Key management'], 1, 'Rollups bundle many transactions and post compact proofs to the main chain.'),
    ]),

  course('ui-ux-design', 'UI/UX Design', 'Design', 'Beginner', 22,
    'Design products people enjoy using: user research, information architecture, wireframes, visual design and usability testing.',
    ['ui', 'ux', 'figma', 'usability', 'design thinking'],
    [
      M('UX Fundamentals and User Research', 25, 'What UX is, the design process and how to understand users.', `
        User experience (UX) design shapes how a product works and feels to the person using it; user interface (UI) design shapes how it looks. Good UX makes a product useful, usable, findable, accessible and desirable.

        A typical design process moves from understanding to making and back:
        1. Research users and their problems.
        2. Define the problem and the goals.
        3. Generate ideas.
        4. Prototype.
        5. Test with real users, and iterate.

        Research methods:
        - Interviews uncover goals, motivations and pain points in the user's own words. Ask about past behaviour ("tell me about the last time you…") rather than hypothetical futures.
        - Surveys gather data from many people quickly but give shallow answers.
        - Contextual inquiry observes people in their real environment, such as a shopkeeper using a billing app at the counter.
        - Analytics show what people do at scale, but not why.

        Research outputs:
        - Personas are fictional but research-based profiles of key user types, with goals, frustrations and context.
        - Journey maps show the steps, thoughts and emotions of a user across an experience, revealing moments of frustration.
        - Problem statements frame the challenge, for example "First-year students need a quick way to find study materials for their registered courses because…".

        The golden rule is that you are not your user: test assumptions instead of designing for yourself.`),
      M('Information Architecture and Wireframing', 25, 'Organising content, navigation and low-fidelity layouts.', `
        Information architecture (IA) organises and labels content so people can find what they need.

        Tools for good IA:
        - Card sorting asks users to group topics into categories (open sorting) or into given categories (closed sorting), revealing their mental model.
        - Tree testing checks whether users can find items in a proposed menu structure before any visual design exists.
        - Sitemaps show the hierarchy of pages, and user flows show the steps to complete a task, such as registering for a course.

        Labels should use the users' words, not internal jargon. Keep navigation consistent across screens, and make the most important tasks reachable in few steps.

        Wireframes are low-fidelity layouts that show structure, content and priority without colours or detailed styling. They focus discussion on what goes where and why, and they are fast to change.
        - Start with paper sketches or simple grey boxes.
        - Show real content where possible; lorem ipsum hides problems with long names or empty states.
        - Design all states: empty, loading, error, partial and ideal.

        Fidelity increases step by step: sketches, then wireframes, then mock-ups with visual design, then interactive prototypes. Making early versions rough tells reviewers that feedback on structure is welcome, and it avoids wasting effort polishing the wrong idea.`),
      M('Visual Design Principles', 30, 'Hierarchy, typography, colour, spacing and consistency.', `
        Visual design guides attention and communicates meaning.

        Visual hierarchy shows what matters most through size, weight, colour, contrast and position. Users scan in patterns (an F-pattern on text-heavy pages, a Z-pattern on simple layouts), so put key information and actions where eyes land.

        Typography:
        - Use one or two typefaces at most, with a clear scale of sizes for headings, body text and captions.
        - Body text on screens is usually at least 16 px, with line lengths of about 50 to 75 characters and line height around 1.4 to 1.6.

        Colour:
        - Use a limited palette: a primary brand colour, neutrals and semantic colours for success, warning and error.
        - Text contrast should meet WCAG guidelines: at least 4.5:1 for normal text.
        - Never rely on colour alone to convey meaning.

        Layout and spacing:
        - Align elements to a grid, and use consistent spacing on a scale such as multiples of 4 or 8 px.
        - White space is not wasted space; it groups related items and makes content readable.

        Gestalt principles explain how we perceive groups: proximity (close items belong together), similarity (similar-looking items are related), closure, continuity and figure–ground.

        Consistency builds trust and speed. Design systems such as Material Design or a company's own system document colours, typography and components so every screen feels part of one product.`),
      M('Interaction Design and Prototyping', 25, 'Usability heuristics, feedback, affordances and interactive prototypes.', `
        Interaction design defines how a product responds to the user.

        Jakob Nielsen's ten usability heuristics are a checklist for any interface:
        1. Visibility of system status: always show what is happening, such as loading or saved.
        2. Match between the system and the real world: use familiar words and concepts.
        3. User control and freedom: provide undo and clear exits.
        4. Consistency and standards.
        5. Error prevention, for example disabling a submit button until the form is valid.
        6. Recognition rather than recall: show options instead of making users remember them.
        7. Flexibility and efficiency: shortcuts for experts.
        8. Aesthetic and minimalist design.
        9. Help users recognise, diagnose and recover from errors, with plain-language messages and a way forward.
        10. Help and documentation.

        Affordances suggest how something can be used (a raised button looks pressable), and signifiers make that obvious. Feedback confirms actions within about 100 ms so the interface feels instant. Microinteractions, such as a heart animating when liked, add clarity and delight.

        Fitts's law says the time to reach a target depends on its distance and size, so make important buttons large and easy to reach. Hick's law says decision time grows with the number of choices, so limit options.

        Interactive prototypes, built in tools such as Figma, link screens with realistic transitions so people can test flows before a single line of code is written.`),
      M('Usability Testing and Accessibility', 25, 'Testing designs with users and designing for everyone.', `
        Usability testing watches real users attempt real tasks with your design. It is the most reliable way to find problems.

        - Recruit participants who match your personas. Testing with about five users per round finds most major issues; run several small rounds rather than one large one.
        - Give realistic tasks ("Register for the Machine Learning course and open its first study material") without telling users how.
        - Ask participants to think aloud, observe without helping and note where they hesitate, err or give up.
        - Measure task success rate, time on task, errors and satisfaction (for example with the System Usability Scale questionnaire).
        - Test can be moderated (a facilitator is present) or unmoderated (remote tools record sessions).

        A/B testing compares two live designs on real traffic to see which performs better on a metric such as sign-ups, but it shows what works, not why.

        Accessibility means designing for people with disabilities, which also helps everyone (captions help in noisy places). The Web Content Accessibility Guidelines (WCAG) are organised under four principles: content must be perceivable, operable, understandable and robust.

        Practical steps:
        - provide text alternatives for images;
        - make everything usable with a keyboard and a screen reader;
        - keep visible focus indicators;
        - ensure sufficient colour contrast and resizable text;
        - label form fields and explain errors clearly;
        - avoid flashing content and give users control over motion and time limits.`),
    ],
    [
      Q('UX Fundamentals and User Research', 'What is a persona?', ['A real customer’s account', 'A research-based profile representing a key user type', 'A colour palette', 'A database table'], 1, 'Personas summarise research about user goals, frustrations and context.'),
      Q('UX Fundamentals and User Research', 'Which research method observes people using a product in their real environment?', ['Survey', 'Contextual inquiry', 'A/B test', 'Card sorting'], 1, 'Contextual inquiry watches users in context, revealing real behaviour.'),
      Q('Information Architecture and Wireframing', 'Which method checks whether users can find items in a proposed menu before visual design?', ['Tree testing', 'Eye tracking', 'Colour testing', 'Load testing'], 0, 'Tree testing evaluates a text-only hierarchy for findability.'),
      Q('Information Architecture and Wireframing', 'Why should wireframes avoid lorem ipsum where possible?', ['It is copyrighted', 'Placeholder text hides real problems like long names or empty states', 'It slows down Figma', 'It changes the font'], 1, 'Real content exposes layout issues early.'),
      Q('Visual Design Principles', 'What is the minimum WCAG contrast ratio for normal body text?', ['2:1', '3:1', '4.5:1', '10:1'], 2, 'WCAG AA requires at least 4.5:1 for normal-size text.'),
      Q('Visual Design Principles', 'Which Gestalt principle says items placed close together are seen as a group?', ['Similarity', 'Proximity', 'Closure', 'Continuity'], 1, 'Proximity groups nearby elements in our perception.'),
      Q('Interaction Design and Prototyping', 'Showing a progress bar during upload follows which heuristic?', ['Error prevention', 'Visibility of system status', 'Aesthetic design', 'Help and documentation'], 1, 'Users should always know what the system is doing.'),
      Q('Interaction Design and Prototyping', 'According to Hick’s law, decision time increases with…', ['Button size', 'The number of choices', 'Screen brightness', 'Font weight'], 1, 'More options mean longer decisions, so limit choices.'),
      Q('Usability Testing and Accessibility', 'About how many users per round typically reveal most major usability problems?', ['1', '5', '50', '500'], 1, 'Small rounds of about five users find most big issues; iterate with more rounds.'),
      Q('Usability Testing and Accessibility', 'Which is NOT one of the four WCAG principles?', ['Perceivable', 'Operable', 'Profitable', 'Robust'], 2, 'The principles are perceivable, operable, understandable and robust (POUR).'),
    ]),

  course('software-testing-and-qa', 'Software Testing & QA', 'Quality Assurance', 'Beginner', 24,
    'Plan and run effective testing: test design techniques, automation, performance and quality processes.',
    ['testing', 'qa', 'selenium', 'automation', 'test cases'],
    [
      M('Testing Principles and the Test Process', 25, 'Why we test, the seven principles and the testing life cycle.', `
        Software testing evaluates a product to find defects and to give confidence that it meets requirements. Quality assurance (QA) is broader: it improves the processes that produce software so fewer defects are made in the first place. Quality control (QC) checks the product itself.

        Key terms: an error (mistake) by a person creates a defect (bug) in the code, which may cause a failure when the code runs.

        The seven testing principles:
        1. Testing shows the presence of defects, not their absence.
        2. Exhaustive testing is impossible, so prioritise by risk.
        3. Early testing saves time and money; a requirements defect costs far more to fix after release.
        4. Defects cluster: a few modules usually contain most bugs.
        5. The pesticide paradox: repeating the same tests stops finding new bugs, so tests must evolve.
        6. Testing is context dependent: a banking app needs different testing from a game.
        7. The absence-of-errors fallacy: a bug-free system that does not meet user needs is still a failure.

        The software testing life cycle (STLC) runs through requirement analysis, test planning, test case design, test environment set-up, test execution and test closure.

        A test plan defines scope, approach, resources, schedule, entry and exit criteria and risks. Exit criteria might be "all critical test cases pass and no open high-severity defects".`),
      M('Test Design Techniques', 30, 'Equivalence partitioning, boundary values, decision tables and state transitions.', `
        Good test design finds the most defects with the fewest tests.

        Black-box techniques derive tests from requirements:
        - Equivalence partitioning divides inputs into groups that should be handled the same way and tests one value from each. For an age field accepting 18 to 60, the partitions are below 18, 18 to 60 and above 60.
        - Boundary value analysis tests at and around the edges of partitions, where bugs cluster: 17, 18, 19, 59, 60 and 61.
        - Decision table testing covers combinations of conditions. For a loan rule depending on salary and credit score, each column of the table is one combination with its expected outcome.
        - State transition testing checks systems that behave differently by state, such as an account that locks after three wrong passwords: test valid transitions and invalid ones.
        - Use case testing follows realistic end-to-end scenarios.

        White-box techniques use the code's structure:
        - Statement coverage checks that every line runs at least once.
        - Branch (decision) coverage checks that every if and loop takes both its true and false paths; 100% branch coverage implies 100% statement coverage, but not the reverse.

        Experience-based techniques include error guessing (trying inputs likely to break things, such as empty fields, very long text, special characters and zero) and exploratory testing, where testers design and run tests at the same time, guided by a charter and time box.`),
      M('Test Cases and Defect Management', 25, 'Writing good test cases and reporting and tracking bugs.', `
        A test case is a set of conditions and steps to check one aspect of the system. A good test case contains:
        - an ID and a clear title;
        - preconditions, such as "user is logged in and registered for one course";
        - test data;
        - numbered steps;
        - the expected result, stated precisely;
        - the actual result and status after execution.

        Test cases should be independent, repeatable and traceable to a requirement through a traceability matrix.

        When a test fails, the tester logs a defect report in a tool such as Jira:
        - a summary that describes the problem precisely ("Quiz timer keeps running after submission");
        - steps to reproduce, the expected and actual results;
        - environment details (browser, OS, build number);
        - evidence such as screenshots, videos or logs;
        - severity and priority.

        Severity is the technical impact (a crash or data loss is critical); priority is the urgency of fixing it from a business view. A spelling mistake in the company name on the home page is low severity but high priority.

        The defect life cycle typically moves through New, Assigned, Open, Fixed, Retest, then Closed or Reopened, with statuses such as Rejected, Duplicate or Deferred where appropriate.

        Metrics such as defect density, defect leakage to production and test case pass rate help teams judge quality and process health.`),
      M('Test Automation', 30, 'What to automate, frameworks and tools such as Selenium and Playwright.', `
        Automation runs tests with software instead of by hand. It is essential for regression testing in continuous integration, where the whole suite runs on every change.

        What to automate: stable, repetitive, high-value tests such as regression suites, smoke tests, data-driven tests with many input sets and API tests. What not to automate: one-off checks, features that change daily and judgements about look and feel, which suit exploratory testing.

        The test automation pyramid recommends many fast unit tests at the base, fewer service or API tests in the middle and a small number of slow, brittle UI tests at the top. An "ice-cream cone" with mostly UI tests is slow and flaky.

        Tools:
        - Unit testing: JUnit and TestNG (Java), pytest (Python), Jest and Vitest (JavaScript).
        - API testing: Postman, REST Assured.
        - Browser UI testing: Selenium WebDriver supports many languages and browsers; Playwright and Cypress offer automatic waiting, which reduces flaky tests.
        - Mobile: Appium.

        Good automation design:
        - The Page Object Model wraps each page's elements and actions in a class, so a UI change is fixed in one place.
        - Use stable locators (IDs, test IDs, roles) rather than fragile XPath tied to layout.
        - Wait for conditions instead of fixed sleeps.
        - Keep tests independent with their own test data, and run them in CI with reports and screenshots on failure.`),
      M('Performance, Security and Non-Functional Testing', 25, 'Load, stress and security testing, and testing in agile teams.', `
        Non-functional testing checks how well the system works, not just whether it works.

        Performance testing:
        - Load testing checks behaviour under expected peak load, such as 2,000 students taking quizzes at once.
        - Stress testing goes beyond the limit to find the breaking point and see whether the system fails gracefully and recovers.
        - Spike testing applies sudden surges, such as results day.
        - Endurance (soak) testing runs a steady load for hours to reveal memory leaks.
        - Measure response time (especially the 95th and 99th percentiles, not just the average), throughput and error rate. Tools include JMeter, k6, Gatling and Locust.

        Security testing looks for vulnerabilities: static code analysis (SAST), dynamic scanning of the running application (DAST) with tools such as OWASP ZAP, dependency scanning and penetration testing.

        Other types:
        - Usability testing with real users.
        - Compatibility testing across browsers, devices and operating systems.
        - Accessibility testing against WCAG.
        - Smoke testing (a quick check that the build is basically working) and sanity testing (a narrow check after a small fix).

        In agile teams, testers work inside the team from the start of each sprint. They help define acceptance criteria, automate tests alongside development and use behaviour-driven development (BDD), with scenarios written as Given–When–Then that business people can read. Shifting testing left (earlier) and monitoring production (shifting right) together give the best quality.`),
    ],
    [
      Q('Testing Principles and the Test Process', 'Which testing principle says repeating the same tests eventually stops finding new bugs?', ['Defect clustering', 'Pesticide paradox', 'Early testing', 'Context dependence'], 1, 'Tests must be reviewed and updated to keep finding new defects.'),
      Q('Testing Principles and the Test Process', 'A mistake by a developer that leads to wrong code is called…', ['A failure', 'An error', 'A test case', 'A requirement'], 1, 'An error (human mistake) produces a defect, which may cause a failure.'),
      Q('Test Design Techniques', 'An age field accepts 18 to 60. Which values does boundary value analysis focus on?', ['30 and 45', '17, 18, 19, 59, 60, 61', '0 and 100', 'Only 18'], 1, 'Values at and around each boundary are most likely to reveal defects.'),
      Q('Test Design Techniques', 'Which technique best covers combinations of several business conditions?', ['Decision table testing', 'Statement coverage', 'Smoke testing', 'Load testing'], 0, 'Decision tables list each combination of conditions with its expected action.'),
      Q('Test Cases and Defect Management', 'A spelling mistake in the company name on the home page is usually…', ['High severity, low priority', 'Low severity, high priority', 'Critical severity', 'Not a defect'], 1, 'It does not break functionality but is urgent for the business’s image.'),
      Q('Test Cases and Defect Management', 'Which item is essential in a good defect report?', ['The tester’s opinion of the developer', 'Clear steps to reproduce', 'The project budget', 'Unrelated screenshots'], 1, 'Reproduction steps let developers see and fix the problem.'),
      Q('Test Automation', 'What does the Page Object Model improve?', ['Test speed only', 'Maintainability by keeping each page’s locators and actions in one class', 'Database performance', 'Security'], 1, 'A UI change then needs to be fixed in one place only.'),
      Q('Test Automation', 'According to the test pyramid, which tests should be most numerous?', ['UI end-to-end tests', 'Manual tests', 'Unit tests', 'Performance tests'], 2, 'Unit tests are fast and stable, so they form the base.'),
      Q('Performance, Security and Non-Functional Testing', 'Running a steady load for many hours to find memory leaks is…', ['Spike testing', 'Endurance (soak) testing', 'Smoke testing', 'Unit testing'], 1, 'Soak tests reveal problems that appear only over time.'),
      Q('Performance, Security and Non-Functional Testing', 'Why look at the 95th percentile response time instead of only the average?', ['It is easier to compute', 'Averages hide the slow experiences many users actually get', 'It is always lower', 'It ignores errors'], 1, 'Percentiles show the tail latency that averages smooth over.'),
    ]),
]);
