import { motion } from 'framer-motion'
import { Server, Container, GitBranch, Cloud, Shield } from 'lucide-react'
import { useReducedMotion } from '../hooks/useReducedMotion'
import SectionHeader from './ui/SectionHeader'

const overviewItems = [
  {
    index: '01',
    icon: Server,
    title: 'Node.js Service',
    description:
      'Express.js REST service exposing a public GET / endpoint and a credential-gated GET /secret endpoint backed by HTTP Basic Authentication and constant-time checks.',
    label: 'Node.js · Express',
    spec: 'GET / · GET /secret · /health',
    span: 'lg:col-span-3',
  },
  {
    index: '02',
    icon: Container,
    title: 'Docker Containerization',
    description:
      'Multi-stage Dockerfile compiling the frontend cleanly before copying only production dependencies and built artifacts into a minimal non-root Alpine image.',
    label: 'Docker · Alpine',
    spec: 'Non-root appuser · .dockerignore',
    span: 'lg:col-span-3',
  },
  {
    index: '03',
    icon: GitBranch,
    title: 'GitHub Actions CI/CD',
    description:
      'Push-to-main automation building tagged container images with Buildx caching, publishing to GHCR, and rolling out zero-downtime restarts over SSH.',
    label: 'GitHub Actions',
    spec: 'build → ghcr.io → ssh deploy',
    span: 'lg:col-span-2',
  },
  {
    index: '04',
    icon: Cloud,
    title: 'Google Cloud Deployment',
    description:
      'Containerized runtime deployed onto a Google Cloud Compute Engine Ubuntu VM with automated restart policies and live HTTP health verification.',
    label: 'GCP Compute Engine',
    spec: 'Ubuntu LTS · Port 3000',
    span: 'lg:col-span-2',
  },
  {
    index: '05',
    icon: Shield,
    title: 'Secrets Management',
    description:
      'Strict isolation of USERNAME, PASSWORD, and SECRET_MESSAGE via .env exclusions and encrypted GitHub Actions Secrets injected solely at container runtime.',
    label: 'Security · Secrets',
    spec: 'Zero Secrets in Repo/Image',
    span: 'lg:col-span-2',
  },
]

export default function Overview() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="overview" className="py-20 md:py-28 relative bg-[#091326]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="Overview"
          title="Engineered for Production Delivery"
          subtitle="Five core subsystems working in unison from local commit to hardened cloud execution."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {overviewItems.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.article
                key={item.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  delay: i * 0.08,
                  type: 'spring',
                  stiffness: 110,
                  damping: 22,
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className={`group relative flex flex-col justify-between p-6 md:p-8 rounded-2xl bg-[#101C36] border border-[#263754] hover:border-[#E31837]/60 transition-colors duration-300 ${item.span}`}
              >
                {/* Top Ferrari Red Hairline Hover Accent */}
                <div
                  className="absolute top-0 left-6 right-6 h-[2px] bg-[#E31837] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full"
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#091326] border border-[#263754] group-hover:border-[#E31837]/50 flex items-center justify-center transition-colors">
                      <Icon className="text-[#E31837]" size={22} />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#A6A9B0] tracking-widest">
                      {item.index}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#FFF9EF] mb-3 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#A6A9B0] leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-[#263754]">
                  <span className="inline-flex px-3 py-1 rounded-md bg-[#263754] text-[#F5EBD8] text-xs font-medium">
                    {item.label}
                  </span>
                  <span className="text-[11px] font-mono text-[#A6A9B0]">{item.spec}</span>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
