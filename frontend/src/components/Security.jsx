import { motion } from 'framer-motion'
import { Shield, Lock, KeyRound, Container, FileX2, TerminalSquare, Check } from 'lucide-react'
import { useReducedMotion } from '../hooks/useReducedMotion'
import SectionHeader from './ui/SectionHeader'

const securityPillars = [
  {
    icon: KeyRound,
    code: 'SEC-01',
    title: 'Environment Variable Management',
    description:
      'Runtime secrets (SECRET_MESSAGE, USERNAME, PASSWORD, PORT) are loaded locally via dotenv from .env and documented structurally via .env.example without real values.',
  },
  {
    icon: Lock,
    code: 'SEC-02',
    title: 'GitHub Actions Secrets',
    description:
      'GCP_HOST, GCP_USERNAME, GCP_SSH_KEY, APP_USERNAME, APP_PASSWORD, and SECRET_MESSAGE reside in encrypted repository secrets and are masked in all workflow logs.',
  },
  {
    icon: Shield,
    code: 'SEC-03',
    title: 'Basic Authentication',
    description:
      'GET /secret parses Base64 credentials safely on the server and compares SHA-256 digests with crypto.timingSafeEqual to mitigate timing side-channels.',
  },
  {
    icon: Container,
    code: 'SEC-04',
    title: 'Docker Image Security',
    description:
      'Multi-stage node:20-alpine builds strip devDependencies and build tooling from production layers, executing Node.js under an unprivileged non-root appuser.',
  },
  {
    icon: FileX2,
    code: 'SEC-05',
    title: '.dockerignore & .gitignore',
    description:
      'Explicit exclusion rules prevent .env, .env.*, .git, and local node_modules from ever entering Git commits or leaking into Docker build contexts.',
  },
  {
    icon: TerminalSquare,
    code: 'SEC-06',
    title: 'Secure SSH Deployment',
    description:
      'Automated rollouts to GCP Compute Engine use dedicated key-based SSH authentication, passing credentials into container runtime memory via environment variables.',
  },
]

const exclusions = [
  '.env and .env.* excluded from both Git and Docker build context',
  'Zero credentials or secret payloads embedded in frontend source bundle',
  'X-Powered-By disabled + nosniff & DENY frame headers enforced',
  'Non-root UID container execution (USER appuser)',
]

export default function Security() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="security"
      className="py-20 md:py-28 relative bg-[#101C36] border-t-2 border-[#E31837] border-b border-b-[#263754]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="Security Perimeter"
          title="Defense in Depth Across Every Layer"
          subtitle="Built so sensitive credentials never touch source control, client bundles, or container layers."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {securityPillars.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  delay: i * 0.06,
                  type: 'spring',
                  stiffness: 110,
                  damping: 22,
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                className="p-6 md:p-7 rounded-2xl bg-[#091326] border border-[#263754] hover:border-[#E31837] transition-colors"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[#E31837]/15 border border-[#E31837]/30 flex items-center justify-center">
                    <Icon className="text-[#E31837]" size={20} />
                  </div>
                  <span className="font-mono text-[11px] font-bold tracking-wider text-[#E31837]">
                    {item.code}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#FFF9EF] mb-2">{item.title}</h3>
                <p className="text-sm text-[#A6A9B0] leading-relaxed">{item.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Navy + Ferrari Red Security Verification Strip */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
          className="rounded-2xl border border-[#E31837]/50 bg-[#091326] p-6 md:p-8"
        >
          <div className="grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5">
              <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#E31837] mb-2">
                Container &amp; Repo Isolation
              </div>
              <h3 className="text-xl font-bold text-[#FFF9EF] mb-2">
                Verified Exclusion Guarantees
              </h3>
              <p className="text-sm text-[#A6A9B0] leading-relaxed">
                Both <code className="text-[#F5EBD8]">.dockerignore</code> and{' '}
                <code className="text-[#F5EBD8]">.gitignore</code> ensure sensitive files stay isolated on the host and out of published images.
              </p>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3">
              {exclusions.map((rule) => (
                <div
                  key={rule}
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#101C36] border border-[#263754]"
                >
                  <Check size={16} className="text-[#24B47E] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-[#F5EBD8] leading-snug">{rule}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
