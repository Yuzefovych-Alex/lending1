import './App.css';

const BRAND = 'AMLBOT';

const PRICING = [
  {
    name: 'Starter',
    price: '0',
    period: 'Free',
    desc: 'Basic checks for personal wallets',
    features: ['1 check per day', 'AML scoring', 'Short risk summary'],
    featured: false,
  },
  {
    name: 'Pro',
    price: '29',
    period: '/ month',
    desc: 'For active traders and small teams',
    features: ['Unlimited checks', 'Full AML report', 'PDF export', 'API access'],
    featured: true,
  },
  {
    name: 'Business',
    price: '99',
    period: '/ month',
    desc: 'For companies and compliance teams',
    features: ['Everything in Pro', 'Team dashboard', 'Priority support', 'Custom integrations'],
    featured: false,
  },
];

const FAQ_ITEMS = [
  {
    q: 'What is AMLBOT AML Verification?',
    a: 'AMLBOT AML Verification is an AML risk checking service from AML BOT. The automated bot analyzes crypto transactions and wallets, detects suspicious activity, and helps reduce money laundering risks.',
  },
  {
    q: 'Which networks are supported?',
    a: 'We support Bitcoin, Ethereum, TRON, BSC, and other major blockchains. New networks are added regularly.',
  },
  {
    q: 'How long does a check take?',
    a: 'Most checks complete in under 30 seconds. Complex wallets with long transaction history may take up to 2 minutes.',
  },
  {
    q: 'Is my data stored?',
    a: 'Private keys are never requested or stored. We only process public addresses and anonymized scan metadata.',
  },
  {
    q: 'Does the service help with regulatory compliance?',
    a: 'AMLBOT provides reports and risk scores that help users and businesses meet AML/KYC requirements and perform due diligence before transactions.',
  },
];

const FEATURES = [
  {
    icon: 'shield',
    title: 'Minimize AML risks',
    text: 'Reliable tools to reduce money laundering risks before you complete a transaction.',
  },
  {
    icon: 'chart',
    title: 'Transaction analysis',
    text: 'The automated bot reviews transfer chains and links to high-risk addresses.',
  },
  {
    icon: 'report',
    title: 'Suspicious activity detection',
    text: 'Flags mixers, sanctions lists, fraud patterns, and other suspicious behavior.',
  },
  {
    icon: 'api',
    title: 'Regulatory compliance',
    text: 'Reports and scoring to meet legal and internal compliance requirements.',
  },
];

function LogoIcon({ size = 32 }) {
  return (
    <svg className="logo-icon" width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="16" fill="url(#logoGrad)" />
      <circle cx="16" cy="16" r="9" fill="none" stroke="#ffffff" strokeWidth="4" />
      <defs>
        <linearGradient id="logoGrad" x1="0" y1="0" x2="32" y2="32">
          <stop stopColor="#1a3cff" />
          <stop offset="1" stopColor="#4f6bff" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#22c55e" aria-hidden="true">
      <path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.77 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" stroke="#3b82f6" strokeWidth="2" />
      <path d="M8 12.5l2.5 2.5L16 9.5" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function WarningIcon({ color }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3L2 21h20L12 3z" stroke={color} strokeWidth="2" strokeLinejoin="round" />
      <path d="M12 9v5M12 17h.01" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function FeatureIcon({ type }) {
  const icons = {
    shield: (
      <path d="M12 2l8 4v6c0 5.25-3.5 10-8 12-4.5-2-8-6.75-8-12V6l8-4z" stroke="currentColor" strokeWidth="1.8" fill="none" />
    ),
    chart: (
      <path d="M4 20V10M10 20V4M16 20v-8M22 20v-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    ),
    report: (
      <>
        <rect x="5" y="3" width="14" height="18" rx="2" stroke="currentColor" strokeWidth="1.8" fill="none" />
        <path d="M9 9h6M9 13h6M9 17h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </>
    ),
    api: (
      <>
        <path d="M8 9a4 4 0 018 0M8 15a4 4 0 018 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path d="M4 12h2M18 12h2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </>
    ),
  };
  return (
    <svg className="feature-icon-svg" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {icons[type]}
    </svg>
  );
}

function ProgressBar({ value, color }) {
  return (
    <div className="progress-track">
      <div className="progress-fill" style={{ width: `${value}%`, backgroundColor: color }} />
    </div>
  );
}

function MetricCard({ icon, label, value, color }) {
  return (
    <div className="metric-card">
      <div className="metric-card-top">
        <span className="metric-icon">{icon}</span>
        <span className="metric-label">{label}</span>
      </div>
      <div className="metric-value">{value}</div>
      <ProgressBar value={parseInt(value, 10)} color={color} />
    </div>
  );
}

function DashboardCard() {
  return (
    <div className="dashboard-card">
      <div className="dashboard-glow" aria-hidden="true" />
      <div className="dashboard-header">
        <h3 className="dashboard-title">{BRAND}</h3>
        <div className="trust-score">
          <span className="trust-score-label">
            AML Score <strong>70%</strong>
          </span>
          <ProgressBar value={70} color="#22c55e" />
        </div>
      </div>

      <div className="wallet-status">
        <span className="status-dot" />
        <span>Wallet Status: Safe</span>
      </div>

      <div className="metrics-grid">
        <MetricCard icon={<StarIcon />} label="Transaction History" value="85%" color="#22c55e" />
        <MetricCard icon={<CheckIcon />} label="Wallet Age" value="72%" color="#3b82f6" />
        <MetricCard icon={<WarningIcon color="#f97316" />} label="AML Exposure" value="45%" color="#f97316" />
        <MetricCard icon={<WarningIcon color="#ef4444" />} label="Suspicious Activity" value="18%" color="#ef4444" />
      </div>

      <div className="risk-section">
        <div className="risk-section-header">
          <span className="risk-section-title">Risk Assessment</span>
          <span className="risk-badge">LOW RISK</span>
        </div>
        <div className="risk-row">
          <span className="risk-row-label">Dark Market Exposure</span>
          <span className="risk-row-value">0.2%</span>
        </div>
      </div>
    </div>
  );
}

function BrandName({ compact = false }) {
  return (
    <span className={`brand-text${compact ? ' brand-text--compact' : ''}`}>
      <span className="brand-name">{BRAND}</span>
      {!compact && <span className="brand-tagline">AML Verification</span>}
    </span>
  );
}

function Header() {
  return (
    <header className="header">
      <div className="header-inner container">
        <a href="#top" className="brand">
          <LogoIcon />
          <BrandName compact />
        </a>

        <nav className="nav" aria-label="Main navigation">
          <a href="#features" className="nav-link">Features</a>
          <a href="#price" className="nav-link">Pricing</a>
          <a href="#faq" className="nav-link">FAQ</a>
        </nav>

        <button type="button" className="btn btn-sm">
          Check your wallet
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>

      <div className="hero-inner container">
        <div className="hero-content">
          <span className="hero-badge">AMLBOT · AML Verification</span>
          <h1 className="hero-title">
            AML risk verification{' '}
            <span className="text-gradient">service</span>
          </h1>
          <p className="hero-subtitle">
            The AML risk verification service from AML BOT offers reliable tools to minimize
            money laundering risks. This automated bot analyzes transactions, detects suspicious
            activity, and helps you meet legal and compliance requirements.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn btn-lg">
              Check your wallet
              <span className="btn-arrow" aria-hidden="true">→</span>
            </button>
            <a href="#price" className="btn btn-ghost btn-lg">
              View pricing
            </a>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <strong>2M+</strong>
              <span>Checks completed</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <strong>30s</strong>
              <span>Average analysis time</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <strong>99.2%</strong>
              <span>Detection accuracy</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <DashboardCard />
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="section features" id="features">
      <div className="container">
        <div className="section-head">
          <span className="section-label">Why {BRAND}</span>
          <h2 className="section-title">Reliable AML verification tools</h2>
          <p className="section-desc">
            AML BOT automates risk control — from one-off wallet scans to full compliance workflows
            for businesses.
          </p>
        </div>
        <div className="features-grid">
          {FEATURES.map((f) => (
            <article key={f.title} className="feature-card">
              <div className="feature-icon-wrap">
                <FeatureIcon type={f.icon} />
              </div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      num: '01',
      title: 'Enter wallet address',
      text: 'Paste a public crypto wallet address or transaction hash to verify.',
    },
    {
      num: '02',
      title: 'Bot analyzes data',
      text: 'AMLBOT scans the blockchain and matches links against risk and sanctions databases.',
    },
    {
      num: '03',
      title: 'Get your AML report',
      text: 'Receive a score, risk level, and recommendations before you complete the deal.',
    },
  ];

  return (
    <section className="section how-it-works">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="section-label">How it works</span>
          <h2 className="section-title">Three steps to a safer transaction</h2>
        </div>
        <div className="steps">
          {steps.map((s) => (
            <div key={s.num} className="step-card">
              <span className="step-num">{s.num}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="section pricing" id="price">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="section-label">Pricing</span>
          <h2 className="section-title">Simple plans for every need</h2>
          <p className="section-desc">Start free. Scale as your verification volume grows.</p>
        </div>
        <div className="pricing-grid">
          {PRICING.map((plan) => (
            <article
              key={plan.name}
              className={`pricing-card${plan.featured ? ' pricing-card--featured' : ''}`}
            >
              {plan.featured && <span className="pricing-popular">Most popular</span>}
              <h3 className="pricing-name">{plan.name}</h3>
              <p className="pricing-desc">{plan.desc}</p>
              <div className="pricing-price">
                {plan.price === '0' ? (
                  <span className="pricing-amount">{plan.period}</span>
                ) : (
                  <>
                    <span className="pricing-currency">$</span>
                    <span className="pricing-amount">{plan.price}</span>
                    <span className="pricing-period">{plan.period}</span>
                  </>
                )}
              </div>
              <ul className="pricing-features">
                {plan.features.map((f) => (
                  <li key={f}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3 8l3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <button type="button" className={`btn ${plan.featured ? 'btn-lg' : 'btn-outline'}`}>
                {plan.price === '0' ? 'Get started free' : 'Choose plan'}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section className="section faq" id="faq">
      <div className="container">
        <div className="faq-layout">
          <div className="section-head">
            <span className="section-label">FAQ</span>
            <h2 className="section-title">Common questions</h2>
            <p className="section-desc">
              Can&apos;t find an answer? Email us at support@amlbot.io
            </p>
          </div>
          <div className="faq-list">
            {FAQ_ITEMS.map((item) => (
              <details key={item.q} className="faq-item">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="cta">
      <div className="container">
        <div className="cta-card">
          <div className="cta-glow" aria-hidden="true" />
          <h2>Ready to check your wallet?</h2>
          <p>
            Start AMLBOT AML Verification and reduce money laundering risks today.
          </p>
          <button type="button" className="btn btn-lg btn-white">
            Check your wallet
            <span className="btn-arrow" aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a href="#top" className="brand">
          <LogoIcon size={28} />
          <BrandName compact />
        </a>
        <nav className="footer-nav" aria-label="Footer">
          <a href="#features">Features</a>
          <a href="#price">Pricing</a>
          <a href="#faq">FAQ</a>
        </nav>
        <p className="footer-copy">
          © {new Date().getFullYear()} {BRAND} · AML BOT. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

function App() {
  return (
    <div className="page">
      <Header />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
