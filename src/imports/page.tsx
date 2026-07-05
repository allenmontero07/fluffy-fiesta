import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col" style={{ background: 'var(--background)' }}>
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4" style={{ background: 'linear-gradient(135deg, var(--navy), var(--primary))' }}>
        <span className="font-bold text-xl tracking-tight text-white" style={{ fontFamily: 'var(--font-sora)' }}>
          Scholar<span style={{ color: 'var(--accent)' }}>BZ</span>
        </span>
        <div className="flex items-center gap-3">
          <Link href="/login" className="btn-press text-sm font-medium px-4 py-2 rounded-lg text-white hover:bg-white/10" style={{ transition: 'background-color 180ms var(--ease-out), transform 180ms var(--ease-out)' }}>
            Sign In
          </Link>
          <Link href="/register" className="btn-press text-sm font-medium px-4 py-2 rounded-lg font-semibold" style={{ background: 'var(--yellow)', color: 'var(--navy)' }}>
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative flex-1 flex flex-col items-center justify-center text-center px-6 py-24 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ background: 'var(--blue)' }} />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ background: 'var(--green)' }} />

        <div className="relative z-10 space-y-6 max-w-3xl">
          <div className="animate-fade-in-up inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold" style={{ background: 'var(--primary)', color: 'white' }}>
            🇧🇿 The Official Scholarship Hub of Belize
          </div>
          <h1 className="animate-fade-in-up delay-1 text-5xl md:text-6xl font-bold leading-tight" style={{ fontFamily: 'var(--font-sora)', color: 'var(--navy)' }}>
            Your future starts with the right{' '}
            <span style={{ color: 'var(--primary)' }}>opportunity</span>
          </h1>
          <p className="animate-fade-in-up delay-2 text-lg max-w-xl mx-auto" style={{ color: 'var(--slate-text)' }}>
            ScholarBelize connects Belizean students with scholarships from organizations across all six districts. One platform, every opportunity.
          </p>
          <div className="animate-fade-in-up delay-3 flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/browse" className="btn-press" style={{ background: 'var(--primary)', color: 'white', padding: '14px 28px', borderRadius: '6px', fontSize: '14px', fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Find Scholarships
              <i className="ti ti-arrow-right" aria-hidden="true" />
            </Link>
            <Link href="/register?role=poster" className="btn-press px-8 py-3.5 rounded-lg font-semibold text-sm border-2 hover:bg-white" style={{ borderColor: 'var(--primary)', color: 'var(--primary)', transition: 'background-color 180ms var(--ease-out), transform 180ms var(--ease-out)' }}>
              Post a Scholarship
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-20 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-12" style={{ fontFamily: 'var(--font-sora)', color: 'var(--navy)' }}>
            Built for Belize
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'For Students', desc: 'Browse scholarships across all six districts, track your applications, and never miss a deadline.' },
              { title: 'For Organizations', desc: 'Post scholarships, set requirements, review applications and documents all in one place.' },
              { title: 'Made in Belize', desc: 'Built specifically for the Belizean education landscape, with local districts and context in mind.' },
            ].map((f, i) => (
              <div key={f.title} className={`animate-fade-in-up delay-${i + 1} p-6 rounded-lg space-y-3`} style={{ background: 'var(--sand)', border: '1px solid var(--border)' }}>
                <h3 className="font-bold" style={{ fontFamily: 'var(--font-sora)', color: 'var(--navy)' }}>{f.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--slate-text)' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-6 py-12" style={{ background: 'linear-gradient(135deg, var(--navy), var(--primary))' }}>
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-8 text-center">
          {[
            { value: '100%', label: 'Free for students' },
            { value: '6', label: 'Districts covered' },
            { value: '∞', label: 'Opportunities waiting' },
          ].map(stat => (
            <div key={stat.label}>
              <p className="text-3xl font-bold mb-1 text-white" style={{ fontFamily: 'var(--font-sora)' }}>{stat.value}</p>
              <p className="text-sm" style={{ color: 'rgba(255,255,255,0.9)' }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-6 text-center text-xs border-t" style={{ color: 'var(--slate-text)', background: 'var(--background)', borderColor: 'var(--border)' }}>
        © 2025 ScholarBelize · Made in Belize 🇧🇿
      </footer>
    </main>
  )
}