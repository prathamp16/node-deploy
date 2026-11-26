import { motion } from 'framer-motion'
import { useReducedMotion } from '../hooks/useReducedMotion'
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
    role: 'Routing layer handling /, /secret, /health, and SPA assets.',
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
    role: 'Repository hosting, branch protection, and encrypted secrets.',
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
    role: 'OCI image registry storing SHA-tagged and latest builds.',
  },
  {
    icon: GcpLogo,
    name: 'Google Cloud Platform',
    category: 'Cloud',
    role: 'Cloud platform hosting virtualized compute workloads.',
  },
  {
    icon: ComputeEngineLogo,
    name: 'Compute Engine',
    category: 'Infrastructure',
    role: 'Dedicated VM instance running the containerized service.',
  },
  {
    icon: UbuntuLogo,
    name: 'Ubuntu Linux',
    category: 'Operating System',
    role: 'LTS Linux host running Docker Engine and host firewall.',
  },
  {
    icon: SshLogo,
    name: 'SSH',
    category: 'Transport',
    role: 'Key-authenticated channel for automated container rollouts.',
  },
]

export default function TechStack() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="tech-stack" className="py-20 md:py-28 bg-[#F5EBD8] text-[#101C36]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#E31837] font-semibold mb-3">
            05 — Technology Stack
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#101C36] mb-3">
            Production Toolchain
          </h2>
          <p className="text-sm sm:text-base text-[#101C36]/75 leading-relaxed">
            Ten focused technologies chosen for operational clarity, minimal footprint, and deterministic cloud execution.
          </p>
        </div>

        {/* Hairline 5x2 Swiss Specification Matrix */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 border-t border-l border-[#101C36]/15">
          {technologies.map((tech, i) => {
            const Icon = tech.icon
            return (
              <motion.div
                key={tech.name}
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: i * 0.03, duration: 0.35 }}
                className="group p-5 sm:p-6 border-r border-b border-[#101C36]/15 bg-[#F5EBD8] hover:bg-[#FFF9EF] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <Icon className="w-6 h-6 text-[#101C36] group-hover:text-[#E31837] transition-colors" />
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#101C36]/60">
                      {tech.category}
                    </span>
                  </div>
                  <h3 className="font-bold text-[#101C36] text-sm sm:text-base mb-1.5">
                    {tech.name}
                  </h3>
                  <p className="text-xs text-[#101C36]/75 leading-relaxed">{tech.role}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
