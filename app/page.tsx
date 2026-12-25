import LineWaves from '@/components/LineWaves';
import PortfolioDock from '@/components/PortfolioDock';

const experiences = [
  {
    company: 'Tohands',
    period: 'June 2026 - Present',
    role: 'Software Development Engineer',
    summary:
      'Backend, internal tools, and cloud infrastructure for smart billing and payment devices used by small merchants in India.',
    highlights: [
      'Built the backend, gRPC contract, and support console for secure remote device support (Kotlin, Spring Boot, PostgreSQL, Laravel). In its first two months, engineers used it to resolve 61 support cases on 59 devices, with a median of about 6 hours from case opened to solved.',
      'Built the media pipeline and admin publishing tool behind in-app merchant stories, with direct-to-S3 uploads, adaptive HLS streaming through MediaConvert and CloudFront, and Terraform. In the first month, 19 stories drew 19,400+ views from 3,200+ unique users, and referral page visits ran about 40% above average while referral-contest stories were live.',
      'Built Laravel and Filament operations tools for support escalation, merchant payments, stories publishing, and settlement workflows.',
      'Built an approval-gated, versioned localization publishing tool and a server-side feature-flag service on OpenFeature and OFREP standards with Redis-cached rules, decoupling feature rollouts and language updates from backend deploys.',
      'Shipped production fixes across payment reconciliation, settlement payouts, and customer messaging, including one that made 39% of customer contacts, previously skipped, eligible for WhatsApp due reminders.',
      'Migrated container images from GHCR to Amazon ECR, and extended the shared CI test and coverage workflow used by 8 repositories, adding Gradle support and a single PR report.'
    ],
    isActive: true
  },
  {
    company: 'BioCompute Inc',
    period: 'Jan 2026 - June 2026',
    role: 'Software Development Intern | Part-time',
    summary:
      'Full-stack web apps, internal biotech tooling, and edge deployment infrastructure for a DNA data storage startup.',
    highlights: [
      'Built and shipped the production website (Next.js 15, TypeScript, Framer Motion) with an integrated Substack RSS blog feed (ISR revalidation), custom scroll animations, and collaboration contact workflows.',
      'Built the Admin CMS and job portal (Next.js, PostgreSQL, Supabase, JWT auth) with RESTful APIs, candidate fitment tracking, comments, automated SMTP notifications, and GitHub Actions CI/CD.',
      'Contributed to BioCompute-ELN, a full-stack electronic lab notebook (Next.js, FastAPI) supporting experiment CRUD, interactive pan/select canvas editing, measurement blocks, and tokenized share links.',
      'Architected a Dockerized edge deployment for the OT-2 + B2A proof-of-concept (FastAPI, Next.js, Nginx, Cloudflare DNS/SSL) self-hosted on Raspberry Pi 5 with dev/prod separation and zero-downtime deploys.',
      'Refactored a cross-platform Windows/Linux codebase into a unified Linux-native modular pipeline and worked on the dynamic threshold analysis pipeline, eliminating environment-specific bugs and easing contributor onboarding.'
    ]
  },
  {
    company: 'MyManah',
    period: 'May 2025 - Aug 2025',
    role: 'Software Development Intern',
    summary:
      'Full-stack mental health platform, AWS cloud architecture, and low-latency LLM inference.',
    highlights: [
      'Built a full-stack mental health platform (React.js, FastAPI, TypeScript) with role-based auth, an admin dashboard, dynamic data pipelines, and blog/pricing workflows.',
      'Designed the AWS architecture using EC2, RDS PostgreSQL, SNS pub/sub, and VPC with gateway routing, plus serverless auth via AWS Lambda and Cognito.',
      'Designed a real-time AI risk-scoring feature routing requests through a FastAPI inference layer to quantized on-device LLM models.',
      'Optimized the inference backend with LoRA fine-tuning and model quantization, cutting API latency by 28%, and set up CI/CD pipelines for automated deployments.'
    ]
  },
  {
    company: 'Crackverbal Edutech',
    period: 'Jan 2025 - Mar 2025',
    role: 'Tech Projects Intern',
    summary:
      'Technical SEO, event-tracked landing pages, and CRM workflow automation.',
    highlights: [
      'Restructured HTML semantics and technical web infrastructure, improving the SEO score from 54 to 85.',
      'Built event-tracked campaign landing pages with JavaScript analytics for funnel and conversion tracking.',
      'Automated lead and data workflows with Python and Zapier integrated into Zoho CRM, saving ~3 hrs/week of manual entry.'
    ]
  }
];

const projects = [
  {
    title: 'RAG Observability Pipeline',
    description:
      'Full-stack RAG pipeline with real-time observability dashboard for latency, token usage, and chunk confidence per query.',
    tech: ['Next.js', 'FastAPI', 'ChromaDB', 'LangChain', 'Groq'],
    accent: 'bg-emerald-400',
    href: 'https://github.com/a8h1km/RAGDog',
    linkLabel: 'GitHub',
    external: true
  },
  {
    title: 'Zoomies',
    description:
      'A side-scrolling runner for mobile and desktop browsers, with eight animal characters, five worlds, 50 designed levels, and an endless mode. A beam-search solver checks that levels can be cleared, and a simulated player measures how hard they are. In development.',
    tech: ['TypeScript', 'PixiJS', 'Box2D (WASM)', 'Web Audio', 'esbuild'],
    accent: 'bg-orange-400',
    href: 'https://github.com/a8h1km/zoomies',
    linkLabel: 'GitHub',
    external: true
  },
  {
    title: 'FinTrack',
    description:
      'Personal finance tracker with a type-safe REST API, Drizzle ORM, and interactive Chart.js spending dashboards.',
    tech: ['Next.js', 'TypeScript', 'Neon', 'Chart.js'],
    accent: 'bg-sky-400',
    href: 'https://fintrackio.vercel.app/',
    external: true
  },
  {
    title: 'Image Steganography App',
    description:
      'A React app for image steganography that hides and retrieves secret text inside image files.',
    tech: ['React', 'Cryptography', 'Image Processing'],
    accent: 'bg-violet-400',
    href: 'https://image-steganography-py.vercel.app',
    external: true
  },
  {
    title: 'Malicious URL Scanner',
    description:
      'A React app that detects malicious URLs and surfaces scan reports from multiple intelligence sources.',
    tech: ['React', 'Security', 'Threat Intelligence'],
    accent: 'bg-amber-400',
    href: 'https://url-scanner-gold.vercel.app/',
    external: true
  },
  {
    title: 'Roadmap.sh Frontend Clone',
    description:
      'A frontend clone inspired by roadmap.sh, focused on layout replication and clean component composition.',
    tech: ['React', 'Frontend Architecture', 'UI Cloning'],
    accent: 'bg-rose-400',
    href: 'https://roadmap-clone-beryl.vercel.app/',
    external: true
  }
];

const skills = [
  {
    label: 'Languages',
    keywords: ['Kotlin', 'Python', 'TypeScript', 'JavaScript', 'PHP', 'C++', 'C']
  },
  {
    label: 'Frontend',
    keywords: ['React', 'Next.js', 'Tailwind CSS', 'HTML5', 'CSS']
  },
  {
    label: 'Backend',
    keywords: [
      'Spring Boot',
      'FastAPI',
      'Node.js',
      'Express.js',
      'Laravel',
      'Filament',
      'gRPC',
      'AWS Lambda',
      'REST APIs',
      'Microservices',
      'System Design',
      'Distributed Systems'
    ]
  },
  {
    label: 'Practices',
    keywords: ['Agile/Scrum', 'Unit Testing', 'Code Review', 'CI/CD', 'Prompt Engineering']
  },
  {
    label: 'Cloud & Infra',
    keywords: [
      'AWS',
      'EC2',
      'RDS',
      'SNS',
      'VPC',
      'Lambda',
      'Cognito',
      'S3',
      'CloudFront',
      'MediaConvert',
      'ECR',
      'Terraform',
      'Helm',
      'Argo CD',
      'Docker',
      'Nginx',
      'Cloudflare',
      'GitHub Actions',
      'Kubernetes (familiar)',
      'Raspberry Pi Edge'
    ]
  },
  {
    label: 'Databases',
    keywords: ['PostgreSQL', 'Redis', 'MySQL', 'MongoDB', 'Supabase', 'Neon', 'ChromaDB']
  },
  {
    label: 'AI/ML',
    keywords: [
      'LLM Integration',
      'RAG Pipelines',
      'LangChain',
      'Vector Embeddings',
      'LoRA Fine-tuning',
      'Model Quantization',
      'Prompt Engineering',
      'Real-time Inference Optimization',
      'Observability'
    ]
  }
];

export default function Home() {
  return (
    <main className="bg-zinc-950 pb-28 text-zinc-100 md:pb-24">
      <PortfolioDock />

      <section id="home" className="relative isolate min-h-screen overflow-hidden">
        <div className="absolute inset-0">
          <LineWaves
            speed={0.1}
            innerLineCount={32}
            outerLineCount={36}
            warpIntensity={1}
            rotation={-45}
            edgeFadeWidth={0}
            colorCycleSpeed={1}
            brightness={0.2}
            color1="#f70303"
            color2="#00ffaa"
            color3="#1300ff"
            enableMouseInteraction
            mouseInfluence={2}
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-zinc-950" />

        <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 pb-10 pt-6 sm:px-10">
          <div className="mt-auto max-w-3xl pb-16 text-left sm:pb-20">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-zinc-200/80">
              Software Development Engineer | Bengaluru
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-6xl">
              Abhishek K M
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-200 sm:text-lg">
              Backend and full-stack engineer. I build production systems with Kotlin, Spring Boot, React, and AWS.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="rounded-full bg-zinc-100 px-6 py-2.5 text-sm font-semibold text-zinc-900 transition hover:bg-white"
              >
                View projects
              </a>
              <a
                href="/Abhishek_KM_Resume_Dec_26.pdf"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-zinc-200/60 px-6 py-2.5 text-sm font-semibold text-zinc-100 transition hover:border-zinc-100"
              >
                Resume
              </a>
              <a
                href="#contact"
                className="rounded-full border border-zinc-200/60 px-6 py-2.5 text-sm font-semibold text-zinc-100 transition hover:border-zinc-100"
              >
                Get in touch
              </a>
            </div>
          </div>

          <a
            href="#work"
            className="self-start text-xs uppercase tracking-[0.22em] text-zinc-300/80 transition hover:text-zinc-100"
          >
            scroll
          </a>
        </div>
      </section>

      <section id="work" className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-white">Experience</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Software Development Engineer at Tohands. Previously shipped production systems across bioengineering, healthtech, and edtech.
            </p>
          </div>
          <p className="text-sm text-zinc-400">{experiences.length} roles</p>
        </div>

        <div className="mt-8 space-y-5">
          {experiences.map((experience) => (
            <article
              key={`${experience.company}-${experience.period}`}
              className={
                experience.isActive
                  ? 'rounded-2xl border border-emerald-500/30 bg-zinc-900/90 p-6 sm:p-7'
                  : 'rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 sm:p-7'
              }
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2.5">
                    {experience.isActive ? (
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" aria-hidden="true" />
                    ) : null}
                    <h3 className="text-xl font-medium text-zinc-100">{experience.company}</h3>
                  </div>
                  <p className="mt-1 text-sm text-zinc-300">{experience.role}</p>
                </div>
                <p className="text-sm text-zinc-400">{experience.period}</p>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300/90">{experience.summary}</p>
              {experience.highlights ? (
                <ul
                  className={
                    experience.isActive
                      ? 'mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-400 marker:text-emerald-400'
                      : 'mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-400 marker:text-zinc-500'
                  }
                >
                  {experience.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="border-y border-zinc-800 bg-zinc-900/60">
        <div className="mx-auto w-full max-w-6xl px-6 py-18 sm:px-10">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-3xl font-semibold tracking-tight text-white">Projects</h2>
            {/* <p className="text-sm text-zinc-300">selected work</p> */}
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="group overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/90 transition duration-300 will-change-transform hover:-translate-y-1 hover:scale-[1.03] hover:border-zinc-600 hover:shadow-[0_16px_40px_rgba(0,0,0,0.35)]"
              >
                <div className={`h-[3px] ${project.accent}`} />
                <div className="p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-xl font-medium text-zinc-100">{project.title}</h3>
                    {project.href ? (
                      <a
                        href={project.href}
                        target={project.external ? '_blank' : undefined}
                        rel={project.external ? 'noreferrer' : undefined}
                        className="inline-flex items-center rounded-full border border-emerald-300/50 bg-emerald-400/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-200 transition hover:bg-emerald-300 hover:text-zinc-900"
                      >
                        {project.linkLabel ?? 'Visit'}
                      </a>
                    ) : (
                      <span className="text-xs font-semibold text-zinc-500">Internal</span>
                    )}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{project.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2 text-xs text-zinc-300">
                    {project.tech.map((item) => (
                      <li key={item} className="rounded-full border border-zinc-700 px-3 py-1">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="mx-auto w-full max-w-6xl px-6 py-18 sm:px-10">
        <h2 className="text-3xl font-semibold tracking-tight text-white">Skills</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <article
              key={skill.label}
              className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/90 p-6 transition duration-300 hover:border-emerald-300/60 hover:shadow-[0_0_30px_rgba(16,185,129,0.18)]"
            >
              <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-emerald-300/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <p className="relative text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300/90">{skill.label}</p>
              <ul className="relative mt-4 flex flex-wrap gap-2 text-xs text-zinc-200">
                {skill.keywords.map((keyword) => (
                  <li key={`${skill.label}-${keyword}`} className="rounded-full border border-zinc-700 px-3 py-1">
                    {keyword}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="border-y border-zinc-800 bg-zinc-900/65">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-5 px-6 py-18 sm:px-10">
          <h2 className="text-3xl font-semibold tracking-tight text-white">Let&apos;s work together</h2>
          <p className="text-zinc-300">Open to internships, contracts, and full-time roles</p>
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <a
              href="mailto:abhikm.369@gmail.com"
              className="rounded-full bg-zinc-100 px-5 py-2 font-medium text-zinc-900 transition hover:bg-white"
            >
              Email me
            </a>
            <a href="https://www.linkedin.com/in/abhishekkm-/" target="_blank" rel="noreferrer" className="text-zinc-200 transition hover:text-white">
              LinkedIn
            </a>
            <a href="https://github.com/a8h1km/" target="_blank" rel="noreferrer" className="text-zinc-200 transition hover:text-white">
              GitHub
            </a>
            <a href="https://leetcode.com/u/a8h104" target="_blank" rel="noreferrer" className="text-zinc-200 transition hover:text-white">
              Leetcode
            </a>
          </div>
        </div>
      </section>

      <footer className="mx-auto w-full max-w-6xl px-6 py-8 text-xs text-zinc-400 sm:px-10">
        <p>(c) 2026 Abhishek K M</p>
        <p className="mt-2">Built with Next.js | Deployed on Vercel | Hosted using Cloudflare</p>
      </footer>
    </main>
  );
}
