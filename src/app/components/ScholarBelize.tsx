import { useState } from "react";
import {
  Search,
  ArrowRight,
  BookOpen,
  Users,
  MapPin,
  Clock,
  ChevronRight,
  Star,
  CheckCircle2,
  GraduationCap,
  Building2,
  Globe,
  Menu,
  X,
  ExternalLink,
  Award,
  TrendingUp,
  FileText,
  Bell,
} from "lucide-react";

// ─── Color tokens ──────────────────────────────────────────────────────────────
const C = {
  navy: "#0F1F3D",
  blue: "#1A56DB",
  blueLight: "#3B82F6",
  gold: "#F59E0B",
  green: "#059669",
  slate: "#64748B",
  muted: "#94A3B8",
  border: "#E2E8F0",
  surface: "#F8FAFC",
  white: "#FFFFFF",
};

// ─── Data ──────────────────────────────────────────────────────────────────────
const SCHOLARSHIPS = [
  {
    id: 1,
    title: "BELTRAIDE Merit Scholarship",
    org: "BELTRAIDE",
    amount: "BZD 5,000",
    deadline: "Aug 15, 2026",
    district: "Nationwide",
    level: "Undergraduate",
    category: "Business",
    featured: true,
  },
  {
    id: 2,
    title: "GOB National Excellence Award",
    org: "Government of Belize",
    amount: "BZD 12,000",
    deadline: "Sep 1, 2026",
    district: "Nationwide",
    level: "Graduate",
    category: "STEM",
    featured: true,
  },
  {
    id: 3,
    title: "Toledo Cultural Heritage Grant",
    org: "Toledo Alcaldes Association",
    amount: "BZD 3,500",
    deadline: "Jul 30, 2026",
    district: "Toledo",
    level: "Any Level",
    category: "Arts & Culture",
    featured: false,
  },
];

const STEPS = [
  {
    n: "01",
    icon: FileText,
    title: "Create your profile",
    desc: "Fill in your academic background, district, and areas of study once — we save it for every application.",
  },
  {
    n: "02",
    icon: Search,
    title: "Discover opportunities",
    desc: "Filter by district, field, amount, or deadline. See every scholarship that matches your exact profile.",
  },
  {
    n: "03",
    icon: GraduationCap,
    title: "Apply with confidence",
    desc: "Submit documents, track status in real time, and receive deadline reminders automatically.",
  },
];

const STATS = [
  { value: "400+", label: "Scholarships listed" },
  { value: "6", label: "Districts covered" },
  { value: "BZD 2M+", label: "In funding available" },
  { value: "100%", label: "Free for students" },
];

const FEATURES = [
  {
    icon: Bell,
    title: "Deadline Alerts",
    desc: "Never miss an application window with personalised email reminders days before close.",
  },
  {
    icon: TrendingUp,
    title: "Application Tracking",
    desc: "One dashboard shows every submission — pending review, approved, or more info needed.",
  },
  {
    icon: Award,
    title: "Verified Listings",
    desc: "Every scholarship is verified by ScholarBZ before it appears, so you only see real opportunities.",
  },
  {
    icon: Globe,
    title: "Local & International",
    desc: "From village-level grants to international scholarships open to Belizeans, it's all here.",
  },
];

const DISTRICTS = ["All Districts", "Corozal", "Orange Walk", "Belize", "Cayo", "Stann Creek", "Toledo"];

// ─── Sub-components ────────────────────────────────────────────────────────────
function CategoryPill({ label }: { label: string }) {
  const map: Record<string, string> = {
    Business: "#DBEAFE",
    STEM: "#D1FAE5",
    "Arts & Culture": "#FDE68A",
    Education: "#EDE9FE",
  };
  const textMap: Record<string, string> = {
    Business: C.blue,
    STEM: C.green,
    "Arts & Culture": "#92400E",
    Education: "#6D28D9",
  };
  return (
    <span
      className="text-xs px-2 py-0.5 rounded-full"
      style={{
        background: map[label] ?? "#F1F5F9",
        color: textMap[label] ?? C.slate,
        fontWeight: 600,
      }}
    >
      {label}
    </span>
  );
}

function ScholarshipCard({ s }: { s: (typeof SCHOLARSHIPS)[0] }) {
  return (
    <div
      className="group relative flex flex-col bg-white rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
      style={{
        border: `1px solid ${C.border}`,
        boxShadow: "0 2px 8px rgba(15,31,61,0.06)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "0 12px 32px rgba(26,86,219,0.14)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "0 2px 8px rgba(15,31,61,0.06)";
      }}
    >
      {s.featured && (
        <div
          className="absolute top-3 right-3 flex items-center gap-1 text-xs px-2 py-1 rounded-full"
          style={{ background: "#FEF3C7", color: "#92400E", fontWeight: 600 }}
        >
          <Star size={10} fill="currentColor" />
          Featured
        </div>
      )}
      <div className="p-6 flex flex-col flex-1 gap-3">
        <div className="flex items-center gap-2">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: "#EFF6FF" }}
          >
            <GraduationCap size={18} color={C.blue} />
          </div>
          <div>
            <p className="text-xs" style={{ color: C.muted }}>
              {s.org}
            </p>
          </div>
        </div>

        <h3
          className="leading-snug"
          style={{ color: C.navy, fontFamily: "'Sora', sans-serif", fontSize: "15px", fontWeight: 700 }}
        >
          {s.title}
        </h3>

        <div className="flex flex-wrap gap-2">
          <CategoryPill label={s.category} />
          <span
            className="text-xs px-2 py-0.5 rounded-full"
            style={{ background: C.surface, color: C.slate, fontWeight: 500 }}
          >
            {s.level}
          </span>
        </div>

        <div className="flex items-center gap-4 mt-auto pt-3" style={{ borderTop: `1px solid ${C.border}` }}>
          <div>
            <p className="text-xs" style={{ color: C.muted }}>
              Amount
            </p>
            <p style={{ color: C.navy, fontWeight: 700, fontSize: "15px" }}>{s.amount}</p>
          </div>
          <div>
            <p className="text-xs" style={{ color: C.muted }}>
              Deadline
            </p>
            <p className="text-xs flex items-center gap-1" style={{ color: C.slate, fontWeight: 500 }}>
              <Clock size={11} />
              {s.deadline}
            </p>
          </div>
          <div className="ml-auto">
            <p className="text-xs flex items-center gap-1" style={{ color: C.slate }}>
              <MapPin size={11} />
              {s.district}
            </p>
          </div>
        </div>
      </div>
      <div className="px-6 pb-5">
        <button
          className="w-full py-2.5 rounded-xl text-sm flex items-center justify-center gap-2 transition-all duration-200 hover:gap-3"
          style={{ background: C.blue, color: C.white, fontWeight: 600 }}
        >
          View & Apply <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────
export function ScholarBelize() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDistrict, setActiveDistrict] = useState("All Districts");
  const [searchVal, setSearchVal] = useState("");

  return (
    <div className="min-h-screen" style={{ fontFamily: "'Inter', sans-serif", background: C.white }}>

      {/* ── Navbar ──────────────────────────────────────────────────────── */}
      <header
        className="sticky top-0 z-50 w-full"
        style={{
          background: "rgba(255,255,255,0.92)",
          backdropFilter: "blur(12px)",
          borderBottom: `1px solid ${C.border}`,
        }}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 select-none">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: C.blue }}
            >
              <GraduationCap size={16} color={C.white} />
            </div>
            <span style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, color: C.navy, fontSize: "17px" }}>
              Scholar<span style={{ color: C.blue }}>BZ</span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {["Browse Scholarships", "For Organizations", "How It Works"].map((l) => (
              <a
                key={l}
                href="#"
                className="text-sm transition-colors hover:text-blue-600"
                style={{ color: C.slate, fontWeight: 500 }}
              >
                {l}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button
              className="text-sm px-4 py-2 rounded-lg transition-colors hover:bg-slate-100"
              style={{ color: C.navy, fontWeight: 600 }}
            >
              Sign In
            </button>
            <button
              className="text-sm px-5 py-2 rounded-lg transition-all hover:opacity-90 active:scale-95"
              style={{ background: C.blue, color: C.white, fontWeight: 600 }}
            >
              Get Started Free
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ color: C.navy }}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div
            className="md:hidden px-6 pb-4 flex flex-col gap-3"
            style={{ borderTop: `1px solid ${C.border}` }}
          >
            {["Browse Scholarships", "For Organizations", "How It Works"].map((l) => (
              <a key={l} href="#" className="py-2 text-sm" style={{ color: C.slate, fontWeight: 500 }}>
                {l}
              </a>
            ))}
            <button
              className="mt-2 py-2.5 rounded-lg text-sm text-center"
              style={{ background: C.blue, color: C.white, fontWeight: 600 }}
            >
              Get Started Free
            </button>
          </div>
        )}
      </header>

      {/* ── Hero ────────────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden"
        style={{
          background: `linear-gradient(150deg, #0F1F3D 0%, #1A3A7A 60%, #1A56DB 100%)`,
          minHeight: "560px",
        }}
      >
        {/* Decorative blobs */}
        <div
          className="absolute top-[-60px] right-[-60px] w-[420px] h-[420px] rounded-full opacity-[0.07]"
          style={{ background: C.blueLight, filter: "blur(80px)" }}
        />
        <div
          className="absolute bottom-[-80px] left-[20%] w-[300px] h-[300px] rounded-full opacity-[0.08]"
          style={{ background: C.gold, filter: "blur(80px)" }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 lg:py-28 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div className="flex flex-col gap-6">
            <div
              className="inline-flex items-center gap-2 w-fit px-4 py-1.5 rounded-full text-xs"
              style={{
                background: "rgba(255,255,255,0.12)",
                color: "rgba(255,255,255,0.9)",
                border: "1px solid rgba(255,255,255,0.18)",
                fontWeight: 600,
                backdropFilter: "blur(8px)",
              }}
            >
              🇧🇿 &nbsp;Official Scholarship Hub of Belize
            </div>

            <h1
              className="leading-tight"
              style={{
                fontFamily: "'Sora', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(2rem, 4vw, 3.25rem)",
                color: C.white,
                lineHeight: 1.15,
              }}
            >
              Find your path to
              <br />
              <span style={{ color: C.gold }}>higher education</span>
              <br />
              in Belize.
            </h1>

            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "16px", lineHeight: 1.7, maxWidth: "480px" }}>
              ScholarBZ connects Belizean students with verified scholarships across all six districts — one platform, every opportunity.
            </p>

            {/* Search bar */}
            <div
              className="flex items-center gap-2 p-2 rounded-xl w-full max-w-lg"
              style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", backdropFilter: "blur(8px)" }}
            >
              <Search size={16} color="rgba(255,255,255,0.5)" className="ml-2 shrink-0" />
              <input
                type="text"
                placeholder="Search scholarships, organizations…"
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                className="flex-1 bg-transparent outline-none text-sm placeholder:text-white/40"
                style={{ color: C.white }}
              />
              <button
                className="shrink-0 px-4 py-2 rounded-lg text-sm transition-opacity hover:opacity-90"
                style={{ background: C.white, color: C.navy, fontWeight: 700 }}
              >
                Search
              </button>
            </div>

            <div className="flex flex-wrap gap-3 mt-1">
              <button
                className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm transition-all hover:opacity-90 active:scale-95"
                style={{ background: C.gold, color: "#1C0A00", fontWeight: 700 }}
              >
                Browse All Scholarships <ArrowRight size={15} />
              </button>
              <button
                className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm transition-all"
                style={{
                  background: "rgba(255,255,255,0.1)",
                  color: C.white,
                  fontWeight: 600,
                  border: "1px solid rgba(255,255,255,0.25)",
                }}
              >
                <Building2 size={15} /> Post a Scholarship
              </button>
            </div>
          </div>

          {/* Right – floating card stack */}
          <div className="hidden lg:flex flex-col gap-4">
            {/* Featured scholarship preview */}
            <div
              className="rounded-2xl p-5 flex flex-col gap-4"
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.15)",
                backdropFilter: "blur(12px)",
              }}
            >
              <div className="flex items-center justify-between">
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.55)", fontWeight: 600 }}>
                  FEATURED OPPORTUNITY
                </p>
                <span
                  className="text-xs px-2 py-0.5 rounded-full flex items-center gap-1"
                  style={{ background: "#FEF3C7", color: "#92400E", fontWeight: 600 }}
                >
                  <Star size={9} fill="currentColor" /> Hot
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "rgba(245,158,11,0.2)" }}
                >
                  <Award size={20} color={C.gold} />
                </div>
                <div>
                  <p
                    className="leading-snug"
                    style={{ color: C.white, fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: "14px" }}
                  >
                    GOB National Excellence Award
                  </p>
                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>Government of Belize</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { l: "Amount", v: "BZD 12,000" },
                  { l: "Level", v: "Graduate" },
                  { l: "Deadline", v: "Sep 1" },
                ].map((item) => (
                  <div
                    key={item.l}
                    className="rounded-xl p-3 text-center"
                    style={{ background: "rgba(255,255,255,0.08)" }}
                  >
                    <p className="text-xs" style={{ color: "rgba(255,255,255,0.45)" }}>
                      {item.l}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: C.white, fontWeight: 700 }}>
                      {item.v}
                    </p>
                  </div>
                ))}
              </div>
              <button
                className="w-full py-2.5 rounded-xl text-sm flex items-center justify-center gap-2 transition-all hover:opacity-90"
                style={{ background: C.blue, color: C.white, fontWeight: 600 }}
              >
                View Details <ArrowRight size={13} />
              </button>
            </div>

            {/* Mini stat row */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { v: "400+", l: "Scholarships" },
                { v: "6", l: "Districts" },
                { v: "Free", l: "Always" },
              ].map((s) => (
                <div
                  key={s.l}
                  className="rounded-xl p-3 text-center"
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.12)",
                  }}
                >
                  <p
                    style={{
                      color: C.white,
                      fontFamily: "'Sora', sans-serif",
                      fontWeight: 800,
                      fontSize: "18px",
                    }}
                  >
                    {s.v}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.45)" }}>
                    {s.l}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ───────────────────────────────────────────────────── */}
      <div style={{ borderBottom: `1px solid ${C.border}` }}>
        <div className="max-w-6xl mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 divide-y md:divide-y-0 md:divide-x" style={{ divideColor: C.border }}>
          {STATS.map((s) => (
            <div key={s.label} className="text-center py-4 md:py-0">
              <p
                style={{
                  fontFamily: "'Sora', sans-serif",
                  fontWeight: 800,
                  fontSize: "1.875rem",
                  color: C.navy,
                }}
              >
                {s.value}
              </p>
              <p className="text-sm mt-0.5" style={{ color: C.slate }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Browse Section ──────────────────────────────────────────────── */}
      <section className="py-20 px-6" style={{ background: C.surface }}>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs mb-1 font-semibold tracking-widest uppercase" style={{ color: C.blue }}>
                Scholarships
              </p>
              <h2
                style={{
                  fontFamily: "'Sora', sans-serif",
                  fontWeight: 700,
                  fontSize: "1.875rem",
                  color: C.navy,
                }}
              >
                Find your opportunity
              </h2>
              <p className="mt-2 text-sm" style={{ color: C.slate }}>
                Browse verified scholarships or filter by your district.
              </p>
            </div>
            <button
              className="shrink-0 flex items-center gap-2 text-sm transition-colors hover:underline"
              style={{ color: C.blue, fontWeight: 600 }}
            >
              View all scholarships <ChevronRight size={15} />
            </button>
          </div>

          {/* District filter */}
          <div className="flex gap-2 flex-wrap mb-8">
            {DISTRICTS.map((d) => (
              <button
                key={d}
                onClick={() => setActiveDistrict(d)}
                className="px-4 py-1.5 rounded-full text-sm transition-all"
                style={{
                  background: activeDistrict === d ? C.navy : C.white,
                  color: activeDistrict === d ? C.white : C.slate,
                  border: `1px solid ${activeDistrict === d ? C.navy : C.border}`,
                  fontWeight: activeDistrict === d ? 600 : 500,
                }}
              >
                {d}
              </button>
            ))}
          </div>

          {/* Cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SCHOLARSHIPS.map((s) => (
              <ScholarshipCard key={s.id} s={s} />
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ────────────────────────────────────────────────── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs mb-2 font-semibold tracking-widest uppercase" style={{ color: C.blue }}>
              Process
            </p>
            <h2
              style={{
                fontFamily: "'Sora', sans-serif",
                fontWeight: 700,
                fontSize: "1.875rem",
                color: C.navy,
              }}
            >
              From search to submission
            </h2>
            <p className="mt-3 text-sm mx-auto max-w-md" style={{ color: C.slate }}>
              ScholarBZ makes the entire journey — finding, preparing, and applying — simple and stress-free.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connector line (desktop) */}
            <div
              className="hidden md:block absolute top-10 left-[16%] right-[16%] h-px"
              style={{ background: `linear-gradient(90deg, ${C.border}, ${C.blue}33, ${C.border})` }}
            />

            {STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={i} className="flex flex-col items-center text-center gap-4 relative">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center z-10 shadow-sm"
                    style={{ background: i === 1 ? C.blue : C.surface, border: `2px solid ${i === 1 ? C.blue : C.border}` }}
                  >
                    <Icon size={24} color={i === 1 ? C.white : C.blue} />
                  </div>
                  <div>
                    <span className="text-xs font-bold tracking-widest" style={{ color: C.muted }}>
                      STEP {step.n}
                    </span>
                    <h3
                      className="mt-1"
                      style={{
                        fontFamily: "'Sora', sans-serif",
                        fontWeight: 700,
                        fontSize: "1rem",
                        color: C.navy,
                      }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-sm mt-2 leading-relaxed" style={{ color: C.slate }}>
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <button
              className="px-8 py-3.5 rounded-xl text-sm transition-all hover:opacity-90 active:scale-95 inline-flex items-center gap-2"
              style={{ background: C.blue, color: C.white, fontWeight: 600 }}
            >
              Create your free account <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* ── Features ────────────────────────────────────────────────────── */}
      <section className="py-20 px-6" style={{ background: C.surface }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs mb-2 font-semibold tracking-widest uppercase" style={{ color: C.blue }}>
              Platform features
            </p>
            <h2
              style={{
                fontFamily: "'Sora', sans-serif",
                fontWeight: 700,
                fontSize: "1.875rem",
                color: C.navy,
              }}
            >
              Everything students need
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="p-6 rounded-2xl flex flex-col gap-4 transition-all duration-300 hover:-translate-y-1 bg-white"
                  style={{ border: `1px solid ${C.border}`, boxShadow: "0 2px 8px rgba(15,31,61,0.04)" }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{ background: "#EFF6FF" }}
                  >
                    <Icon size={20} color={C.blue} />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontFamily: "'Sora', sans-serif",
                        fontWeight: 700,
                        fontSize: "15px",
                        color: C.navy,
                      }}
                    >
                      {f.title}
                    </h3>
                    <p className="text-sm mt-1.5 leading-relaxed" style={{ color: C.slate }}>
                      {f.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── For Organizations ───────────────────────────────────────────── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div
            className="rounded-3xl overflow-hidden grid lg:grid-cols-2"
            style={{ background: `linear-gradient(135deg, ${C.navy} 0%, #1A3A7A 100%)` }}
          >
            {/* Left */}
            <div className="p-10 lg:p-14 flex flex-col gap-6">
              <div
                className="inline-flex items-center gap-2 w-fit px-4 py-1.5 rounded-full text-xs"
                style={{
                  background: "rgba(245,158,11,0.15)",
                  color: C.gold,
                  border: "1px solid rgba(245,158,11,0.3)",
                  fontWeight: 600,
                }}
              >
                <Building2 size={12} />
                For Organizations
              </div>

              <h2
                style={{
                  fontFamily: "'Sora', sans-serif",
                  fontWeight: 800,
                  fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                  color: C.white,
                  lineHeight: 1.2,
                }}
              >
                Reach every qualified student in Belize
              </h2>

              <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "15px", lineHeight: 1.7 }}>
                ScholarBZ gives organizations a verified platform to post scholarships, set eligibility criteria, and manage applicants — all in one streamlined portal.
              </p>

              <ul className="flex flex-col gap-3">
                {[
                  "Post in minutes, reach thousands of students",
                  "Review applications & documents online",
                  "Set custom eligibility requirements",
                  "Publish scholarship results directly",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 size={16} color={C.gold} className="mt-0.5 shrink-0" />
                    <span style={{ color: "rgba(255,255,255,0.8)", fontSize: "14px" }}>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                className="self-start flex items-center gap-2 px-6 py-3 rounded-xl text-sm transition-all hover:opacity-90"
                style={{ background: C.gold, color: "#1C0A00", fontWeight: 700 }}
              >
                Post a Scholarship <ArrowRight size={15} />
              </button>
            </div>

            {/* Right – Dashboard mockup */}
            <div className="hidden lg:flex items-end justify-end p-8 relative overflow-hidden">
              <div
                className="absolute inset-0 opacity-5"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)",
                  backgroundSize: "28px 28px",
                }}
              />
              <div className="relative z-10 w-full max-w-xs flex flex-col gap-3">
                <div
                  className="rounded-2xl p-5"
                  style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)" }}
                >
                  <p className="text-xs mb-3" style={{ color: "rgba(255,255,255,0.5)", fontWeight: 600 }}>
                    APPLICATION OVERVIEW
                  </p>
                  <div className="flex items-end justify-between gap-2">
                    {[
                      { l: "Total", v: "87", c: C.white },
                      { l: "Under Review", v: "34", c: "#93C5FD" },
                      { l: "Approved", v: "41", c: "#6EE7B7" },
                      { l: "Pending", v: "12", c: C.gold },
                    ].map((item) => (
                      <div key={item.l} className="text-center">
                        <p style={{ color: item.c, fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: "20px" }}>
                          {item.v}
                        </p>
                        <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>
                          {item.l}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                {[
                  { name: "Maria Tun", status: "Approved", icon: "✓" },
                  { name: "Jose Palacio", status: "Under Review", icon: "…" },
                  { name: "Anna Chan", status: "Pending Docs", icon: "!" },
                ].map((a) => (
                  <div
                    key={a.name}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl"
                    style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)" }}
                  >
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center text-xs"
                      style={{ background: "rgba(255,255,255,0.15)", color: C.white, fontWeight: 700 }}
                    >
                      {a.name[0]}
                    </div>
                    <div className="flex-1">
                      <p style={{ color: C.white, fontSize: "12px", fontWeight: 600 }}>{a.name}</p>
                      <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "11px" }}>{a.status}</p>
                    </div>
                    <ExternalLink size={12} color="rgba(255,255,255,0.3)" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonial ─────────────────────────────────────────────────── */}
      <section className="py-20 px-6" style={{ background: C.surface }}>
        <div className="max-w-3xl mx-auto text-center">
          <div
            className="inline-flex items-center justify-center w-12 h-12 rounded-full mb-6"
            style={{ background: "#DBEAFE" }}
          >
            <BookOpen size={22} color={C.blue} />
          </div>
          <blockquote
            style={{
              fontFamily: "'Sora', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(1.15rem, 2.5vw, 1.5rem)",
              color: C.navy,
              lineHeight: 1.5,
            }}
          >
            "ScholarBZ helped me find a scholarship I never knew existed. I submitted everything from my phone — the whole process took less than 20 minutes."
          </blockquote>
          <div className="flex items-center justify-center gap-3 mt-6">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-sm"
              style={{ background: C.blue, color: C.white, fontWeight: 700 }}
            >
              K
            </div>
            <div className="text-left">
              <p style={{ color: C.navy, fontWeight: 600, fontSize: "14px" }}>Kezia Martinez</p>
              <p className="text-xs" style={{ color: C.muted }}>
                UB Student · Cayo District
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ──────────────────────────────────────────────────── */}
      <section className="py-20 px-6 bg-white">
        <div
          className="max-w-4xl mx-auto rounded-3xl text-center px-8 py-14"
          style={{
            background: `linear-gradient(135deg, ${C.blue}, #3B82F6)`,
          }}
        >
          <h2
            style={{
              fontFamily: "'Sora', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(1.5rem, 3.5vw, 2.5rem)",
              color: C.white,
              lineHeight: 1.2,
            }}
          >
            Your scholarship is waiting.
          </h2>
          <p className="mt-4 max-w-md mx-auto" style={{ color: "rgba(255,255,255,0.8)", fontSize: "16px" }}>
            Join thousands of Belizean students who've already used ScholarBZ to fund their education. Free to start, forever.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
            <button
              className="px-8 py-3.5 rounded-xl text-sm transition-all hover:opacity-90 active:scale-95 inline-flex items-center gap-2"
              style={{ background: C.white, color: C.blue, fontWeight: 700 }}
            >
              Browse Scholarships <ArrowRight size={15} />
            </button>
            <button
              className="px-8 py-3.5 rounded-xl text-sm transition-all inline-flex items-center gap-2"
              style={{
                background: "rgba(255,255,255,0.15)",
                color: C.white,
                fontWeight: 600,
                border: "1px solid rgba(255,255,255,0.3)",
              }}
            >
              <Users size={15} /> For Organizations
            </button>
          </div>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────────────────── */}
      <footer style={{ background: C.navy, color: "rgba(255,255,255,0.6)" }}>
        <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: C.blue }}
              >
                <GraduationCap size={16} color={C.white} />
              </div>
              <span style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, color: C.white, fontSize: "17px" }}>
                Scholar<span style={{ color: C.gold }}>BZ</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: "rgba(255,255,255,0.5)" }}>
              Connecting Belizean students with scholarships across all six districts. One platform, every opportunity.
            </p>
            <p className="text-xs mt-2" style={{ color: "rgba(255,255,255,0.3)" }}>
              🇧🇿 Made with pride in Belize
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-3">
            <p className="text-sm" style={{ color: C.white, fontWeight: 600 }}>
              Students
            </p>
            {["Browse Scholarships", "Create Account", "Login", "How It Works"].map((l) => (
              <a
                key={l}
                href="#"
                className="text-sm hover:text-white transition-colors"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                {l}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-sm" style={{ color: C.white, fontWeight: 600 }}>
              Organizations
            </p>
            {["Post a Scholarship", "Organization Portal", "Pricing", "Contact"].map((l) => (
              <a
                key={l}
                href="#"
                className="text-sm hover:text-white transition-colors"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                {l}
              </a>
            ))}
          </div>
        </div>

        <div
          className="border-t px-6 py-5"
          style={{ borderColor: "rgba(255,255,255,0.08)" }}
        >
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
              © 2026 ScholarBZ · All rights reserved.
            </p>
            <div className="flex gap-4">
              {["Privacy Policy", "Terms of Service"].map((l) => (
                <a
                  key={l}
                  href="#"
                  className="text-xs hover:text-white transition-colors"
                  style={{ color: "rgba(255,255,255,0.3)" }}
                >
                  {l}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
