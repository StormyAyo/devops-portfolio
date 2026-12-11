// Edit this file only: all site content lives here.
export const profile = {
  name: "Olaniyan Michael Ayoade",
  roles: ["Kubernetes Specialist", "Terraform Engineer", "CI/CD Architect", "Cloud Automation"],
  headline: "I build reliable cloud systems that scale with confidence",
  intro:
    "DevOps & Cloud Engineer specializing in Kubernetes, CI/CD, Terraform, and automation, focused on building production-grade platforms that enable teams to move fast without breaking things.",
  about:
    "I design and run cloud platforms for teams that ship daily. My work covers cluster operations, infrastructure as code, deployment pipelines, observability, and cost control.",
  skills: ["Kubernetes", "Docker", "Terraform", "AWS", "Azure", "GitHub Actions", "ArgoCD", "Helm", "Prometheus", "Grafana", "Linux", "Python", "Bash"],
  links: {
    booking: "https://cal.com/your-handle",
    email: "mailto:mcolaniyan@gmail.com",
    resume: "/resume.pdf",
    discord: "https://discord.gg/your-invite",
    github: "https://github.com/your-handle",
    linkedin: "https://linkedin.com/in/your-handle",
    youtube: "https://youtube.com/@your-handle",
  },
};

export const projects = [
  { title: "GitOps Platform on EKS", desc: "Multi-environment Kubernetes platform with ArgoCD, Helm, and automated rollbacks.", tags: ["Kubernetes", "ArgoCD", "AWS"], href: "https://github.com/your-handle/gitops-platform" },
  { title: "Terraform Module Library", desc: "Reusable, tested modules for VPCs, EKS, and RDS, adopted across 12 teams.", tags: ["Terraform", "AWS"], href: "https://github.com/your-handle/terraform-modules" },
  { title: "CI/CD Pipeline Templates", desc: "Shared GitHub Actions workflows that cut build times by 40%.", tags: ["GitHub Actions", "Docker"], href: "https://github.com/your-handle/pipelines" },
  { title: "Observability Stack", desc: "Prometheus, Grafana, and Loki dashboards with alerting tied to SLOs.", tags: ["Prometheus", "Grafana"], href: "https://github.com/your-handle/observability" },
];

export const blogs = [
  { title: "Zero-downtime deployments on Kubernetes", date: "2026-10-12", href: "#" },
  { title: "Terraform state: lessons from a bad Friday", date: "2026-08-03", href: "#" },
  { title: "Cutting your CI bill without slowing builds", date: "2026-05-21", href: "#" },
];

export const videos = [
  { title: "Kubernetes in 30 minutes", href: "https://youtube.com/@your-handle" },
  { title: "Build a CI/CD pipeline from scratch", href: "https://youtube.com/@your-handle" },
  { title: "Terraform for beginners", href: "https://youtube.com/@your-handle" },
];

export const experience = [
  { role: "Senior DevOps Engineer", org: "Company A", period: "2024 to present", points: ["Run 40+ production clusters across two clouds.", "Reduced deploy time from 45 to 8 minutes."] },
  { role: "DevOps Engineer", org: "Company B", period: "2021 to 2024", points: ["Moved 60 services to Kubernetes.", "Introduced infrastructure as code with Terraform."] },
  { role: "Systems Engineer", org: "Company C", period: "2019 to 2021", points: ["Automated server provisioning with Ansible and Bash."] },
];
