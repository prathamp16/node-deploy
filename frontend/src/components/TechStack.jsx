import { motion } from 'framer-motion'
import { useReducedMotion } from '../hooks/useReducedMotion'
import SectionHeader from './ui/SectionHeader'
import {
  NodeJsLogo,
  ExpressLogo,
  DockerLogo,
  GitHubLogo,
  GitHubActionsLogo,
  GhcrLogo,
  GcpLogo,
  ComputeEngineLogo,
  UbuntuLogo,
  SshLogo,
} from './ui/BrandLogos'

const technologies = [
  {
    icon: NodeJsLogo,
    name: 'Node.js',
    category: 'Runtime',
    role: 'Event-driven JavaScript runtime powering the HTTP API service.',
  },
  {
    icon: ExpressLogo,
    name: 'Express.js',
    category: 'Framework',
    role: 'Minimalist routing layer handling /, /secret, /health, and SPA assets.',
  },
  {
    icon: DockerLogo,
    name: 'Docker',
    category: 'Container',
    role: 'Multi-stage builds compiling frontend and backend into one image.',
  },
  {
    icon: GitHubLogo,
    name: 'GitHub',
    category: 'Source Control',
    role: 'Repository hosting, branch protection, and encrypted secrets store.',
  },
  {
    icon: GitHubActionsLogo,
    name: 'GitHub Actions',
    category: 'CI/CD',
    role: 'Automated build, image push, and remote deployment workflow.',
  },
  {
    icon: GhcrLogo,
    name: 'GitHub Container Registry',
    category: 'Registry',
    role: 'OCI image registry storing SHA-tagged and latest container builds.',
  },
  {
    icon: GcpLogo,
    name: 'Google Cloud Platform',
    category: 'Cloud',
    role: 'Production cloud platform hosting virtualized compute workloads.',
  },
  {
    icon: ComputeEngineLogo,
    name: 'Compute Engine',
    category: 'Infrastructure',
    role: 'Dedicated VM instance running the containerized Node.js service.',
  },
  {
    icon: UbuntuLogo,
    name: 'Ubuntu Linux',
    category: 'Operating System',
    role: 'Hardened LTS Linux host running the Docker daemon and firewall.',
  },
  {
    icon: SshLogo,
    name: 'SSH',
    category: 'Deployment Transport',
    role: 'Key-authenticated encrypted channel for automated container rollouts.',
  },
]

export default function TechStack() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="tech-stack" className="py-20 md:py-28 relative bg-[#091326]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="Technology Stack"
          title="Built on Proven Infrastructure"
          subtitle="Every layer chosen for operational clarity, minimal footprint, and deterministic cloud execution."
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {technologies.map((tech, i) => {
            const Icon = tech.icon
            return (
              <motion.div
                key={tech.name}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  delay: i * 0.04,
                  type: 'spring',
                  stiffness: 120,
                  damping: 22,
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="group p-5 rounded-2xl bg-[#101C36] border border-[#263754] hover:border-[#E31837]/50 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#091326] border border-[#263754] group-hover:border-[#E31837]/40 flex items-center justify-center text-[#F5EBD8] group-hover:text-[#E31837] transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#A6A9B0]">
                      {tech.category}
                    </span>
                  </div>
                  <h3 className="font-bold text-[#FFF9EF] text-sm sm:text-base mb-1.5">
                    {tech.name}
                  </h3>
                  <p className="text-xs text-[#A6A9B0] leading-relaxed">{tech.role}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
