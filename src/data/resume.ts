export type Education = {
  school: string;
  years: string;
  degree: string;
  location: string;
  coursework?: string;
};

export type Project = {
  name: string;
  tech: string;
  link?: { label: string; href: string };
  year: string;
  points: string[];
};

export type SkillGroup = {
  category: string;
  items: string;
};

export const resume = {
  name: "Md Nauman Athar Hasan",
  location: "Kolkata, India",
  email: "mdnauman@proton.me",
  links: [
    { label: "mnah.dev", href: "https://mnah.dev" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/nauman-hasan-53a66630a/",
    },
    { label: "GitHub", href: "https://github.com/mnah05" },
    { label: "LeetCode", href: "https://leetcode.com/u/notagujju" },
  ],
  education: [
    {
      school: "Dehradun Institute of Technology (DIT)",
      years: "2024 -- 2028",
      degree: "B.Tech in Computer Science and Engineering",
      location: "Dehradun, India",
      coursework: "Data Structures & Algorithms, Operating Systems, DBMS",
    },
    {
      school: "St. Thomas' Day School",
      years: "2024",
      degree: "Higher Secondary (10+2)",
      location: "Kolkata, India",
    },
  ] satisfies Education[],
  projects: [
    {
      name: "Envitoo",
      tech: "Go, PostgreSQL, Redis, NATS JetStream, Clerk",
      year: "",
      points: [
        "Built a production-grade event management platform with a transactional outbox pattern over NATS JetStream, powering reliable async delivery of OTP and ticket-confirmation emails via Resend",
        "Implemented Clerk-based auth with lazy user provisioning, Redis-backed OTP verification (HMAC-SHA256), and QR-code check-in via signed access tokens for guest registration and ticketing",
        "Built volunteer application management system; deployed on a Linode server behind Caddy with automatic HTTPS",
      ],
    },
    {
      name: "Fishstick",
      tech: "Go, PostgreSQL, RabbitMQ, Docker Compose",
      link: { label: "GitHub", href: "https://github.com/mnah05/fishstick" },
      year: "",
      points: [
        "Built a durable Go job execution system with scheduling, dispatch, and recovery across PostgreSQL, RabbitMQ, and worker processes",
        "Implemented a transactional outbox and relay to keep job creation and message dispatch consistent across PostgreSQL and RabbitMQ",
        "Added lease heartbeats, fencing tokens, retries, cooperative cancellation, and dead-letter records to handle worker failures safely",
      ],
    },
    {
      name: "Nexus KV",
      tech: "Go, Raft Consensus, WAL, Docker",
      link: { label: "GitHub", href: "https://github.com/mnah05/nexus" },
      year: "",
      points: [
        "Built a persistent, distributed key-value store in Go implementing the Raft consensus protocol for leader election, replicated writes, and read replicas across a multi-node cluster",
        "Engineered WAL-backed durability with atomic snapshotting and automatic compaction, exposing operational endpoints (raft status, health/readiness checks, metrics) for cluster observability",
        "Built an embedded web dashboard for real-time cluster inspection and containerized the stack with Docker Compose, supporting one-command startup of a 3-node local cluster",
      ],
    },
  ] satisfies Project[],
  skills: [
    { category: "Languages", items: "Go, JavaScript, SQL" },
    {
      category: "Backend",
      items: "Go, Hono, Node.js, REST APIs, JWT Authentication, Clerk",
    },
    {
      category: "Databases",
      items: "PostgreSQL, MySQL, Redis, SQLC, Supabase, Database Design",
    },
    {
      category: "Cloud & Infra",
      items:
        "Cloudflare Workers, Cloudflare R2, Wrangler, Docker, Docker Compose, NATS JetStream, Git, Linux, golang-migrate, zerolog, GitHub Actions",
    },
    {
      category: "Concepts",
      items:
        "Async Job Processing, Redis Streams, Write-Behind Caching, Rate Limiting, Idempotency, Graceful Shutdown",
    },
  ] satisfies SkillGroup[],
} as const;
