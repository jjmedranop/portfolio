import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import Image from 'next/image'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'Alex Rivera — Cloud Engineering Portfolio',
  description: 'Cloud engineering projects by Alex Rivera: AWS, GCP, Terraform, and Kubernetes.',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#fcfdfe',
}

const profile = {
  name: 'Juan Medrano',
  role: 'AWS Cloud Engineer',
  avatar: '',
  about:
    "I'm a cloud engineer who builds reliable, cost-efficient infrastructure on AWS. I work mostly with Terraform, Kubernetes, and CI/CD pipelines, and I care about systems that are simple to run and easy for other engineers to understand.",
  links: [
    { label: 'Email', href: 'mailto:hello@example.com' },
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  ],
}

const projects = [
  {
    title: 'Multi-account AWS landing zone',
    description:
      'A Terraform-defined AWS Organization with guardrails, centralized logging, and self-service account creation.',
    github: 'https://github.com/',
  },
  {
    title: 'GKE developer platform',
    description:
      'A Kubernetes platform on GKE with GitOps deployments through Argo CD and preview environments for every pull request.',
    github: 'https://github.com/',
  },
  {
    title: 'Serverless event pipeline',
    description:
      'An event-driven ingestion pipeline built with API Gateway, Kinesis, Lambda, and DynamoDB, defined in AWS CDK.',
    github: 'https://github.com/',
  },
  {
    title: 'Observability stack',
    description:
      'A monitoring setup using OpenTelemetry, Prometheus, and Grafana with alerting based on service level objectives.',
    github: 'https://github.com/',
  },
]

export default function HomePage() {
  return (
    <div className={`${geist.variable} ${geistMono.variable} page-gradient min-h-dvh font-sans antialiased`}>
      <main className="mx-auto flex w-full max-w-2xl flex-col gap-16 px-5 py-16 md:py-24">
        <header className="flex flex-col items-center gap-6 text-center">
          <div className="bg-brand-gradient rounded-full p-1">
            <Image
              src={profile.avatar || '/placeholder.svg'}
              alt={`Portrait of ${profile.name}`}
              width={128}
              height={128}
              priority
              className="size-28 rounded-full border-4 border-background object-cover"
            />
          </div>

          <div className="flex flex-col gap-1">
            <h1 className="text-gradient text-3xl font-semibold tracking-tight">{profile.name}</h1>
            <p className="text-muted-foreground">{profile.role}</p>
          </div>

          <nav aria-label="Profile links" className="flex flex-wrap justify-center gap-2">
            {profile.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="rounded-full border px-4 py-2 text-sm font-medium transition-colors hover:bg-secondary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <p className="max-w-xl leading-relaxed text-muted-foreground text-pretty">{profile.about}</p>
        </header>

        <section aria-labelledby="projects-heading" className="flex flex-col gap-4">
          <h2 id="projects-heading" className="text-sm font-medium text-muted-foreground">
            Projects
          </h2>
          <ul className="flex flex-col gap-3">
            {projects.map((project) => (
              <li key={project.title} className="flex flex-col gap-2 rounded-2xl border bg-card p-5">
                <h3 className="font-semibold">{project.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{project.description}</p>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-fit text-sm font-medium text-accent underline-offset-4 hover:underline"
                >
                  {'View on GitHub →'}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      {process.env.NODE_ENV === 'production' && <Analytics />}
    </div>
  )
}
