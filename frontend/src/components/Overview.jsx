import { motion } from 'framer-motion'
import { Server, Container, GitBranch, Cloud, Shield } from 'lucide-react'
import { useReducedMotion } from '../hooks/useReducedMotion'

const subsystems = [
  {
    index: '01',
    icon: Server,
    title: 'Node.js Service',
    tag: 'Express.js',
    description:
      'Exposes a public GET / endpoint returning Hello, world! and a credential-protected GET /secret endpoint backed by HTTP Basic Authentication and constant-time digest verification.',
  },
  {
    index: '02',
    icon: Container,
    title: 'Docker Containerization',
    tag: 'Multi-Stage Alpine',
    description:
      'Compiles frontend assets in Stage 1, installs production-only Node dependencies in Stage 2, and executes under an unprivileged appuser with .env excluded.',
  },
  {
    index: '03',
    icon: GitBranch,
    title: 'GitHub Actions CI/CD',
    tag: 'Automated Pipeline',
    description:
      'On every push to main, builds and caches the image with Buildx, publishes SHA and latest tags to GHCR, and rolls out updates over SSH.',
  },
  {
    index: '04',
    icon: Cloud,
    title: 'Google Cloud Deployment',
    tag: 'Compute Engine',
    description:
      'Runs the containerized service on an Ubuntu Linux VM with automatic restart policies and post-deploy /health verification on port 3000.',
  },
  {
    index: '05',
    icon: Shield,
    title: 'Secrets Management',
    tag: 'Zero-Leak Policy',
    description:
      'Keeps USERNAME, PASSWORD, and SECRET_MESSAGE out of Git history, frontend bundles, and Docker image layers — injecting them strictly at runtime.',
  },
]

export default function Overview() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="overview" className="py-20 md:py-28 bg-[#F5EBD8] text-[#101C36]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#E31837] font-semibold mb-3">
              01 — System Overview
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#101C36] leading-tight mb-4">
              Five subsystems. One cohesive delivery pipeline.
            </h2>
            <p className="text-sm sm:text-base text-[#101C36]/75 leading-relaxed">
              Every layer is intentionally scoped so local development, container builds, and cloud execution stay predictable and auditable.
            </p>
          </div>

          {/* Right Hairline-Divided Architectural Ledger */}
          <div className="lg:col-span-8 border-t border-[#101C36]/20 divide-y divide-[#101C36]/15">
            {subsystems.map((item, i) => {
              const Icon = item.icon
              return (
                <motion.article
                  key={item.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    delay: i * 0.05,
                    duration: 0.38,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative py-6 sm:py-7 pl-4 sm:pl-5 transition-colors hover:bg-[#FFF9EF]/70"
                >
                  {/* Crisp left Ferrari-red indicator on hover */}
                  <span
                    className="absolute left-0 top-6 bottom-6 w-[2px] bg-[#E31837] scale-y-0 group-hover:scale-y-100 transition-transform duration-200 origin-top"
                    aria-hidden="true"
                  />

                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold text-[#E31837] tabular-nums">
                        {item.index}
                      </span>
                      <Icon size={18} className="text-[#101C36]" />
                      <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#101C36]">
                        {item.title}
                      </h3>
                    </div>

                    <span className="inline-flex self-start px-2.5 py-0.5 rounded border border-[#101C36]/20 bg-[#FFF9EF] font-mono text-[11px] font-medium text-[#101C36]">
                      {item.tag}
                    </span>
                  </div>

                  <p className="text-sm sm:text-[15px] text-[#101C36]/80 leading-relaxed sm:pl-9 max-w-2xl">
                    {item.description}
                  </p>
                </motion.article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
