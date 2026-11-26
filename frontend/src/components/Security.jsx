import { Shield, Lock, KeyRound, Container, FileX2, TerminalSquare, Check } from 'lucide-react'

const securityPillars = [
  {
    icon: KeyRound,
    code: 'SEC-01',
    title: 'Environment Variable Management',
    description:
      'SECRET_MESSAGE, USERNAME, PASSWORD, and PORT are loaded locally via dotenv from .env and documented via .env.example without real values.',
  },
  {
    icon: Lock,
    code: 'SEC-02',
    title: 'GitHub Actions Secrets',
    description:
      'GCP_HOST, GCP_USERNAME, GCP_SSH_KEY, APP_USERNAME, APP_PASSWORD, and SECRET_MESSAGE live in encrypted GitHub Secrets and are masked in logs.',
  },
  {
    icon: Shield,
    code: 'SEC-03',
    title: 'Basic Authentication',
    description:
      'GET /secret parses Base64 credentials safely on the server and compares SHA-256 digests with crypto.timingSafeEqual.',
  },
  {
    icon: Container,
    code: 'SEC-04',
    title: 'Docker Image Security',
    description:
      'Multi-stage node:20-alpine builds strip devDependencies and run Node.js as an unprivileged non-root appuser.',
  },
  {
    icon: FileX2,
    code: 'SEC-05',
    title: '.dockerignore & .gitignore',
    description:
      'Explicit exclusion rules prevent .env, .env.*, .git, and node_modules from entering Git history or Docker build contexts.',
  },
  {
    icon: TerminalSquare,
    code: 'SEC-06',
    title: 'Secure SSH Deployment',
    description:
      'Automated rollouts to GCP Compute Engine use key-based SSH authentication and inject credentials only at container runtime.',
  },
]

const exclusions = [
  '.env and .env.* excluded from Git and Docker build context',
  'Zero credentials or secret payloads in frontend source code',
  'X-Powered-By disabled + nosniff & DENY frame headers',
  'Non-root UID container execution (USER appuser)',
]

export default function Security() {
  return (
    <section
      id="security"
      className="py-20 md:py-28 bg-[#101C36] border-t-2 border-[#E31837] border-b border-b-[#263754]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Perimeter Summary */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#E31837] font-semibold mb-3">
                06 — Security Architecture
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#FFF9EF] leading-tight mb-4">
                Defense in Depth Across Every Layer
              </h2>
              <p className="text-sm sm:text-base text-[#A6A9B0] leading-relaxed">
                Designed so credentials never touch version control, client JavaScript bundles, or container image layers.
              </p>
            </div>

            <div className="rounded-lg border border-[#E31837]/40 bg-[#091326] p-5 space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#E31837] font-semibold">
                Verified Isolation Guarantees
              </div>
              <ul className="space-y-2.5">
                {exclusions.map((rule) => (
                  <li key={rule} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F5EBD8]">
                    <Check size={15} className="text-[#24B47E] shrink-0 mt-0.5" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right 2x3 Security Controls Grid */}
          <div className="lg:col-span-8 rounded-lg border border-[#263754] bg-[#263754] grid sm:grid-cols-2 gap-px overflow-hidden">
            {securityPillars.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="p-6 bg-[#091326] space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <Icon size={17} className="text-[#E31837]" />
                      <h3 className="text-base font-bold text-[#FFF9EF]">{item.title}</h3>
                    </div>
                    <span className="font-mono text-[10px] font-bold text-[#E31837]">
                      {item.code}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#A6A9B0] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
