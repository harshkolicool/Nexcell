import { useEffect, useRef, useState, useCallback } from "react";
import { MemoryRouter, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useInView, animate } from "framer-motion";

/* ─── Theme ──────────────────────────────────── */
const P = "#7c3aed";
const O = "#f97316";
const CYAN = "#06b6d4";
const BG = "#08080f";

/* ─── Variants ───────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const pageAnim = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.22, ease: "easeIn" } },
};

/* ─── Data ───────────────────────────────────── */
const events = [
  { id: 1, title: "Nexcell Pitch Night Vol. 7", date: "Nov 14, 2024", location: "Innovation Hall · Room 201", desc: "Eight student teams pitched to active investors. $5,000 in seed prizes awarded to the top three ventures.", category: "Pitch Night", attendees: 180, img: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80" },
  { id: 2, title: "Startup Weekend Campus Edition", date: "Oct 5–6, 2024", location: "Engineering Block · Maker Lab", desc: "54 hours, 12 teams, 1 winner. Blank canvas to validated MVP with 15 industry mentors.", category: "Hackathon", attendees: 96, img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80" },
  { id: 3, title: "Inside the Cap Table — VC Fireside", date: "Sep 19, 2024", location: "Business School Auditorium", desc: "Managing partners from two top-tier firms answered candid questions about what gets funded and what founders always get wrong.", category: "Speaker", attendees: 210, img: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80" },
  { id: 4, title: "Go-to-Market Masterclass", date: "Aug 22, 2024", location: "Design Studio B", desc: "Customer discovery, positioning, and acquiring your first 100 users with zero marketing budget.", category: "Workshop", attendees: 52, img: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80" },
  { id: 5, title: "Founder Alumni Mixer", date: "Jul 11, 2024", location: "The Greenhouse Rooftop", desc: "Alumni who've raised funding and launched products shared what they wish they'd known earlier.", category: "Networking", attendees: 140, img: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=800&q=80" },
  { id: 6, title: "Spring Demo Day 2024", date: "May 2, 2024", location: "Main Auditorium", desc: "Six cohort teams showcased semester-long ventures to 400+ students, faculty, investors, and press.", category: "Demo Day", attendees: 400, img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80" },
];

const catColor: Record<string, string> = {
  "Pitch Night": P, Hackathon: CYAN, Speaker: "#10b981",
  Workshop: O, Networking: "#f59e0b", "Demo Day": "#f43f5e",
};

const team = [
  { name: "Arjun Mehta",   role: "President",            major: "CS & Business",      bio: "2× founder. Raised pre-seed at 20. Obsessed with fintech for underserved markets.",           color: P,        initials: "AM" },
  { name: "Sofia Navarro", role: "Vice President",        major: "Industrial Design",   bio: "Designer turned founder. Believes every great product begins with relentless user empathy.",  color: CYAN,     initials: "SN" },
  { name: "James Liu",     role: "Head of Events",        major: "Economics",           bio: "Has run 25+ events — from 10-person workshops to 400-seat demo days.",                        color: O,        initials: "JL" },
  { name: "Priya Sharma",  role: "Head of Marketing",     major: "Marketing & Comms",   bio: "Grew two club socials to 10k followers with zero paid spend. Storyteller at heart.",          color: "#10b981", initials: "PS" },
  { name: "Omar Hassan",   role: "Head of Partnerships",  major: "Business Admin",      bio: "Brokered 12 sponsorship and mentorship deals this year. Loves connecting dots.",              color: "#f59e0b", initials: "OH" },
  { name: "Lily Chen",     role: "Treasurer",             major: "Finance",             bio: "Every dollar Nexcell spends is intentional — she makes sure of it.",                         color: "#f43f5e", initials: "LC" },
];

const programs = [
  { step: "01", label: "Ideate", icon: "💡", color: "#f59e0b", title: "Find Your Idea",  desc: "Weekly idea jams, customer interview workshops, and validation sprints — before you write a single line of code.", perks: ["Problem-market fit sessions", "Customer interview frameworks", "Weekly accountability groups"] },
  { step: "02", label: "Build",  icon: "🔨", color: O,         title: "Ship Your MVP",   desc: "Structured 8-week build sprints, technical co-founder matching, and our maker lab to turn ideas into prototypes.", perks: ["Maker lab & hardware access", "Co-founder speed dating", "Weekly build check-ins"] },
  { step: "03", label: "Launch", icon: "🚀", color: P,         title: "Go to Market",    desc: "Pitch coaching, investor office hours, and a Demo Day mainstage slot. Everything you need to raise your first round.", perks: ["Pitch deck critique sessions", "Investor intro program", "Demo Day mainstage slot"] },
];

const testimonials = [
  { quote: "Nexcell gave me my first co-founder, my first customer, and the confidence to drop my return offer and go all-in.", name: "Keiran Walsh", tag: "Founder, Clearpath AI · Nexcell '22", color: P },
  { quote: "The Pitch Night feedback was brutal and exactly what I needed. We rewrote our deck and closed our pre-seed two months later.", name: "Divya Krishnan", tag: "CEO, Flowly · Nexcell '23", color: O },
  { quote: "I came in with a vague idea and left with a validated product, a team of three, and real users. No other club does that.", name: "Marcus Osei", tag: "CTO, Lumi Health · Nexcell '23", color: CYAN },
];

const values = [
  { icon: "⚡", title: "Bias to Action",       desc: "Done beats perfect. Ship something this week and learn from real feedback." },
  { icon: "🤝", title: "Radical Transparency", desc: "We share what's working and what isn't — with each other and the broader community." },
  { icon: "🌍", title: "Build for Impact",      desc: "We care about solving real problems, not chasing trends or vanity metrics." },
  { icon: "🔁", title: "Iterate Relentlessly", desc: "Failure is data. Every bad idea teaches you something a textbook never could." },
];

const milestones = [
  { year: "2019", event: "Nexcell founded by 5 students in a dorm room with zero budget." },
  { year: "2020", event: "First Pitch Night held virtually during lockdown — 40 attendees." },
  { year: "2021", event: "Launched the 3-stage cohort program. Hosted our first official Demo Day." },
  { year: "2022", event: "Crossed 100 active members. First alumni-backed sponsorship secured." },
  { year: "2023", event: "Two cohort startups raised pre-seed funding totalling $1.2M." },
  { year: "2024", event: "240+ members, 38 startups launched, $2.1M raised by alumni." },
];

const sponsors = [
  { name: "TechVentures", tier: "Gold" },
  { name: "BuildLab",     tier: "Gold" },
  { name: "Sequoia Scout",tier: "Silver" },
  { name: "Notion",       tier: "Silver" },
  { name: "AWS Activate", tier: "Silver" },
  { name: "Figma for Edu",tier: "Bronze" },
];

/* Fixed stats — no awkward count-up suffixes */
const stats = [
  { display: "240+",  label: "Active Members",    num: 240 },
  { display: "3×",    label: "Cohorts Per Year",  num: 3 },
  { display: "38",    label: "Startups Launched", num: 38 },
  { display: "$2.1M", label: "Alumni Raised",     num: null },
];

/* ─── Helpers ────────────────────────────────── */
function useCountNum(target: number | null, inView: boolean) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView || target === null) return;
    const ctrl = animate(0, target, { duration: 1.6, ease: "easeOut", onUpdate: (v) => setVal(Math.floor(v)) });
    return () => ctrl.stop();
  }, [inView, target]);
  return val;
}

/* ─── Shared UI ──────────────────────────────── */
function Orb({ x, y, size, color, dur }: { x: string; y: string; size: number; color: string; dur: number }) {
  return (
    <motion.div
      style={{ position: "absolute", left: x, top: y, width: size, height: size, borderRadius: "50%", background: `radial-gradient(circle, ${color}28 0%, transparent 68%)`, pointerEvents: "none", zIndex: 0 }}
      animate={{ y: [0, -26, 0], x: [0, 12, 0], scale: [1, 1.06, 1] }}
      transition={{ duration: dur, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

function Tag({ children, color = P }: { children: React.ReactNode; color?: string }) {
  return (
    <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: 3.5, textTransform: "uppercase", color, marginBottom: 14 }}>
      {children}
    </div>
  );
}

function FadeUp({ children, delay = 0, style }: { children: React.ReactNode; delay?: number; style?: React.CSSProperties }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"}
      variants={{ hidden: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0, transition: { duration: 0.58, delay, ease: [0.22, 1, 0.36, 1] } } }}
      style={style}>
      {children}
    </motion.div>
  );
}

/* ─── Stat card with fixed count-up ─────────── */
function StatCard({ display, label, num, i }: { display: string; label: string; num: number | null; i: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const count = useCountNum(num, inView);

  const shown = num !== null ? (display.startsWith("$") ? `$${count}M` : display.endsWith("+") ? `${count}+` : display.endsWith("×") ? `${count}×` : String(count)) : display;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: i * 0.1 }}
      style={{ textAlign: "center", padding: "32px 44px", borderRight: i < stats.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none" }}
    >
      <motion.div
        animate={inView ? { scale: [0.8, 1.04, 1] } : {}}
        transition={{ duration: 0.5, delay: i * 0.1 + 0.2 }}
        style={{ fontSize: 32, fontWeight: 900, letterSpacing: "-1.5px", color: "#fff", lineHeight: 1, marginBottom: 8 }}
      >
        {shown}
      </motion.div>
      <div style={{ fontSize: 12, color: "rgba(255,255,255,0.36)", fontWeight: 500, letterSpacing: 0.3 }}>{label}</div>
    </motion.div>
  );
}

/* ─── Nav ────────────────────────────────────── */
function Nav() {
  const navigate = useNavigate();
  const loc = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const go = useCallback((path: string) => navigate(path), [navigate]);

  useEffect(() => {
    const handler = () => {
      const y = window.scrollY || document.getElementById("page-scroll")?.scrollTop || 0;
      setScrolled(y > 20);
    };
    window.addEventListener("scroll", handler, { passive: true });
    document.getElementById("page-scroll")?.addEventListener("scroll", handler, { passive: true });
    return () => {
      window.removeEventListener("scroll", handler);
      document.getElementById("page-scroll")?.removeEventListener("scroll", handler);
    };
  }, []);

  const links = [
    { label: "Home", path: "/" },
    { label: "Programs", path: "/programs" },
    { label: "Events", path: "/past-events" },
    { label: "About", path: "/about" },
    { label: "Team", path: "/team" },
  ];

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: "sticky", top: 0, zIndex: 200,
        background: scrolled ? "rgba(8,8,15,0.95)" : "rgba(8,8,15,0.45)",
        backdropFilter: "blur(28px)",
        borderBottom: `1px solid ${scrolled ? "rgba(255,255,255,0.07)" : "transparent"}`,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 52px", height: 66,
        transition: "background 0.3s, border-color 0.3s",
      }}
    >
      <button onClick={() => go("/")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 10, padding: 0 }}>
        <motion.div whileHover={{ rotate: 14, scale: 1.1 }}
          style={{ width: 36, height: 36, background: `linear-gradient(135deg,${P},${O})`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 16, color: "#fff", boxShadow: `0 4px 16px ${P}44` }}>
          N
        </motion.div>
        <span style={{ fontWeight: 800, fontSize: 17, color: "#fff", letterSpacing: "-0.5px" }}>Nexcell</span>
        <span style={{ fontSize: 10, color: "rgba(255,255,255,0.2)", fontWeight: 600, letterSpacing: 2.5, textTransform: "uppercase" }}>Club</span>
      </button>

      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        {links.map((l) => {
          const active = loc.pathname === l.path;
          return (
            <button key={l.path} onClick={() => go(l.path)}
              style={{ background: active ? "rgba(124,58,237,0.12)" : "none", border: "none", cursor: "pointer", fontSize: 14, fontWeight: active ? 600 : 400, color: active ? "#fff" : "rgba(255,255,255,0.42)", padding: "6px 14px", borderRadius: 8, position: "relative" }}>
              {l.label}
              {active && (
                <motion.span layoutId="nav-active"
                  style={{ position: "absolute", inset: 0, borderRadius: 8, border: `1px solid ${P}44`, zIndex: -1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 34 }} />
              )}
            </button>
          );
        })}
        <div style={{ width: 1, height: 20, background: "rgba(255,255,255,0.08)", margin: "0 8px" }} />
        <motion.button whileHover={{ scale: 1.05, boxShadow: `0 8px 28px ${P}55` }} whileTap={{ scale: 0.96 }}
          onClick={() => go("/about")}
          style={{ background: `linear-gradient(135deg,${P},${O})`, border: "none", borderRadius: 9, padding: "9px 22px", color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer", boxShadow: `0 4px 18px ${P}44` }}>
          Apply Now
        </motion.button>
      </div>
    </motion.nav>
  );
}

/* ─── Footer ─────────────────────────────────── */
function Footer() {
  const navigate = useNavigate();
  return (
    <footer style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "40px 52px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 20 }}>
      <button onClick={() => navigate("/")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 10, padding: 0 }}>
        <div style={{ width: 30, height: 30, background: `linear-gradient(135deg,${P},${O})`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 14, color: "#fff" }}>N</div>
        <span style={{ fontWeight: 800, fontSize: 15, color: "#fff" }}>Nexcell</span>
        <span style={{ color: "rgba(255,255,255,0.18)", fontSize: 13 }}>Entrepreneurship Club</span>
      </button>
      <div style={{ fontSize: 12, color: "rgba(255,255,255,0.18)" }}>© 2025 Nexcell. All rights reserved.</div>
      <div style={{ display: "flex", gap: 24 }}>
        {["Instagram", "LinkedIn", "Twitter"].map((s) => (
          <motion.a key={s} href="#" whileHover={{ color: "#fff", y: -2 }}
            style={{ fontSize: 13, color: "rgba(255,255,255,0.28)", textDecoration: "none", display: "block" }}>{s}</motion.a>
        ))}
      </div>
    </footer>
  );
}

/* ══════════════════════════════════════════════
   HOME
══════════════════════════════════════════════ */
function Home() {
  const navigate = useNavigate();

  return (
    <>
      {/* ── HERO ── */}
      <section style={{ minHeight: "92vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "80px 48px 60px", position: "relative", overflow: "hidden" }}>
        <Orb x="4%"  y="6%"  size={580} color={P}   dur={7} />
        <Orb x="62%" y="1%"  size={460} color={O}   dur={9} />
        <Orb x="36%" y="56%" size={340} color={CYAN} dur={11} />

        {/* Dot grid */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)", backgroundSize: "32px 32px", pointerEvents: "none", maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)" }} />

        {/* Badge */}
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 36, background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.25)", borderRadius: 100, padding: "8px 20px", position: "relative", zIndex: 1 }}>
          <motion.span animate={{ scale: [1, 1.6, 1], opacity: [1, 0.4, 1] }} transition={{ duration: 2, repeat: Infinity }}
            style={{ width: 7, height: 7, background: O, borderRadius: "50%", display: "inline-block", boxShadow: `0 0 10px ${O}` }} />
          <span style={{ fontSize: 12, fontWeight: 600, color: "#c4b5fd", letterSpacing: 0.3 }}>Now Recruiting · Spring 2025 Cohort Open</span>
        </motion.div>

        {/* Headline */}
        <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ fontSize: "clamp(44px,6vw,80px)", fontWeight: 900, lineHeight: 1.04, letterSpacing: "-3px", marginBottom: 28, maxWidth: 900, position: "relative", zIndex: 1 }}>
          The club where{" "}
          <motion.span
            animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            style={{ background: `linear-gradient(130deg,${P},#a78bfa,${O},${CYAN},${P})`, backgroundSize: "300%", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            student founders
          </motion.span>
          <br />actually get built.
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.2 }}
          style={{ fontSize: 18, color: "rgba(255,255,255,0.46)", lineHeight: 1.78, maxWidth: 500, marginBottom: 48, position: "relative", zIndex: 1 }}>
          Nexcell is where entrepreneurship stops being a buzzword and starts being a practice. We ideate, build, and launch — together.
        </motion.p>

        {/* CTAs */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.28 }}
          style={{ display: "flex", gap: 14, marginBottom: 80, position: "relative", zIndex: 1 }}>
          <motion.button whileHover={{ scale: 1.05, boxShadow: `0 16px 56px ${P}55` }} whileTap={{ scale: 0.97 }}
            onClick={() => navigate("/about")}
            style={{ background: `linear-gradient(135deg,${P},${O})`, border: "none", borderRadius: 12, padding: "15px 36px", color: "#fff", fontSize: 16, fontWeight: 700, cursor: "pointer", boxShadow: `0 6px 32px ${P}44` }}>
            Apply to Join →
          </motion.button>
          <motion.button whileHover={{ scale: 1.03, background: "rgba(255,255,255,0.09)" }} whileTap={{ scale: 0.97 }}
            onClick={() => navigate("/past-events")}
            style={{ background: "rgba(255,255,255,0.055)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: "15px 32px", color: "rgba(255,255,255,0.72)", fontSize: 16, fontWeight: 500, cursor: "pointer" }}>
            See Our Events
          </motion.button>
        </motion.div>

        {/* Stats bar — fixed display values */}
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.38 }}
          style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 20, display: "flex", overflow: "hidden", position: "relative", zIndex: 1 }}>
          {stats.map((s, i) => (
            <StatCard key={s.label} {...s} i={i} />
          ))}
        </motion.div>
      </section>

      {/* ── PROGRAM OVERVIEW ── */}
      <section style={{ padding: "110px 52px", maxWidth: 1160, margin: "0 auto" }}>
        <FadeUp style={{ textAlign: "center", marginBottom: 72 }}>
          <Tag color={O}>How It Works</Tag>
          <h2 style={{ fontSize: 46, fontWeight: 900, letterSpacing: "-2px", lineHeight: 1.08, marginBottom: 16 }}>From spark to startup<br />in one semester.</h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.38)", maxWidth: 400, margin: "0 auto" }}>Three stages. Structured accountability. Real outcomes.</p>
        </FadeUp>

        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }}
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
          {programs.map((p, idx) => (
            <motion.div key={p.step} variants={fadeUp}
              whileHover={{ y: -10, boxShadow: `0 24px 64px ${p.color}18` }}
              onClick={() => navigate("/programs")}
              style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${p.color}28`, borderRadius: 24, padding: "38px 32px 32px", cursor: "pointer", position: "relative", overflow: "hidden" }}>

              {/* Step watermark */}
              <div aria-hidden style={{ position: "absolute", bottom: -8, right: 6, fontSize: 108, fontWeight: 900, lineHeight: 1, color: `${p.color}09`, letterSpacing: -8, userSelect: "none", pointerEvents: "none" }}>{p.step}</div>

              {/* Icon */}
              <motion.div whileHover={{ rotate: 8, scale: 1.1 }}
                style={{ width: 54, height: 54, background: `${p.color}16`, border: `1px solid ${p.color}30`, borderRadius: 15, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, marginBottom: 24 }}>
                {p.icon}
              </motion.div>

              <Tag color={p.color}>{p.label}</Tag>
              <div style={{ fontSize: 21, fontWeight: 800, letterSpacing: "-0.5px", marginBottom: 12, lineHeight: 1.2 }}>{p.title}</div>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.42)", lineHeight: 1.72, margin: "0 0 22px" }}>{p.desc}</p>
              <div style={{ fontSize: 13, color: p.color, fontWeight: 700 }}>Explore stage →</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── RECENT EVENTS ── */}
      <section style={{ padding: "110px 52px", background: `linear-gradient(180deg, ${BG} 0%, rgba(124,58,237,0.05) 45%, rgba(249,115,22,0.03) 75%, ${BG} 100%)` }}>
        <div style={{ maxWidth: 1160, margin: "0 auto" }}>
          <FadeUp>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 56 }}>
              <div>
                <Tag color={O}>Recent Events</Tag>
                <h2 style={{ fontSize: 44, fontWeight: 900, letterSpacing: "-2px", lineHeight: 1.08 }}>Pitch nights.<br />Hackathons. Firesides.</h2>
              </div>
              <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                onClick={() => navigate("/past-events")}
                style={{ background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.25)", borderRadius: 10, padding: "11px 24px", color: "#fb923c", fontSize: 14, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap" }}>
                View All →
              </motion.button>
            </div>
          </FadeUp>

          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
            style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
            {events.slice(0, 3).map((e) => (
              <motion.div key={e.id} variants={fadeUp} whileHover={{ y: -7, boxShadow: `0 20px 56px rgba(0,0,0,0.4)` }}
                onClick={() => navigate("/past-events")}
                style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, overflow: "hidden", cursor: "pointer" }}>
                <div style={{ height: 160, background: `url(${e.img}) center/cover`, position: "relative" }}>
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,8,15,0.8) 0%, transparent 55%)" }} />
                  <div style={{ position: "absolute", top: 12, left: 12, background: catColor[e.category], borderRadius: 6, padding: "4px 10px", fontSize: 10, fontWeight: 800, color: "#fff", letterSpacing: 0.5 }}>{e.category}</div>
                </div>
                <div style={{ padding: "18px 20px 22px" }}>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", marginBottom: 8 }}>{e.date}</div>
                  <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 8, lineHeight: 1.3 }}>{e.title}</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.26)" }}>👥 {e.attendees} attended</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ padding: "110px 52px" }}>
        <div style={{ maxWidth: 1160, margin: "0 auto" }}>
          <FadeUp style={{ textAlign: "center", marginBottom: 60 }}>
            <Tag color={P}>Member Stories</Tag>
            <h2 style={{ fontSize: 44, fontWeight: 900, letterSpacing: "-2px" }}>Built here. Launched from here.</h2>
          </FadeUp>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
            style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 22 }}>
            {testimonials.map((t) => (
              <motion.div key={t.name} variants={fadeUp} whileHover={{ y: -6, boxShadow: `0 20px 60px ${t.color}14` }}
                style={{ background: "rgba(255,255,255,0.025)", border: `1px solid ${t.color}18`, borderRadius: 22, padding: "32px 28px" }}>
                {/* Top accent bar */}
                <div style={{ width: 36, height: 3, background: `linear-gradient(90deg,${t.color},transparent)`, borderRadius: 2, marginBottom: 20 }} />
                <p style={{ fontSize: 15, lineHeight: 1.82, color: "rgba(255,255,255,0.72)", marginBottom: 24, fontStyle: "italic" }}>"{t.quote}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12, paddingTop: 20, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                  <div style={{ width: 40, height: 40, borderRadius: "50%", background: `${t.color}20`, border: `1.5px solid ${t.color}50`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: t.color, flexShrink: 0 }}>
                    {t.name.split(" ").map((w) => w[0]).join("")}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14, color: "#fff" }}>{t.name}</div>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", marginTop: 2 }}>{t.tag}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── APPLY CTA ── */}
      <section style={{ padding: "0 52px 120px" }}>
        <FadeUp>
          <div style={{ maxWidth: 860, margin: "0 auto", background: `linear-gradient(135deg,${P}16,${O}0e)`, border: `1px solid ${P}28`, borderRadius: 32, padding: "80px 60px", position: "relative", overflow: "hidden", textAlign: "center" }}>
            <Orb x="66%" y="-20%" size={300} color={O} dur={8} />
            <Orb x="-10%" y="50%" size={280} color={P} dur={10} />
            <div style={{ position: "relative", zIndex: 1 }}>
              <div style={{ display: "inline-block", background: `${O}1c`, border: `1px solid ${O}38`, borderRadius: 8, padding: "6px 14px", fontSize: 11, color: "#fb923c", fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 28 }}>Spring 2025 · Applications Open</div>
              <h2 style={{ fontSize: 48, fontWeight: 900, letterSpacing: "-2.5px", lineHeight: 1.04, marginBottom: 18 }}>Ready to build<br />something real?</h2>
              <p style={{ fontSize: 16, color: "rgba(255,255,255,0.45)", lineHeight: 1.75, maxWidth: 450, margin: "0 auto 44px" }}>We accept ambitious students at any stage — half-baked idea, side project, or just the drive to figure it out.</p>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", marginBottom: 20 }}>
                <input placeholder="Your university email"
                  style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, padding: "14px 20px", fontSize: 15, color: "#fff", outline: "none", width: 268 }} />
                <motion.button whileHover={{ scale: 1.04, boxShadow: `0 10px 36px ${P}55` }} whileTap={{ scale: 0.96 }}
                  style={{ background: `linear-gradient(135deg,${P},${O})`, border: "none", borderRadius: 10, padding: "14px 26px", color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap" }}>
                  Apply Now →
                </motion.button>
              </div>
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.2)" }}>No prior experience required · Rolling admissions · 3 cohorts per year</p>
            </div>
          </div>
        </FadeUp>
      </section>

      <Footer />
    </>
  );
}

/* ══════════════════════════════════════════════
   PROGRAMS
══════════════════════════════════════════════ */
function Programs() {
  const navigate = useNavigate();
  return (
    <>
      <div style={{ padding: "80px 52px 56px", maxWidth: 1160, margin: "0 auto", position: "relative", overflow: "hidden" }}>
        <Orb x="62%" y="-5%" size={420} color={O} dur={8} />
        <FadeUp>
          <Tag color={O}>Curriculum</Tag>
          <h1 style={{ fontSize: 56, fontWeight: 900, letterSpacing: "-2.5px", lineHeight: 1.04, marginBottom: 18, position: "relative", zIndex: 1 }}>The Nexcell Program</h1>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.42)", lineHeight: 1.74, maxWidth: 500, position: "relative", zIndex: 1 }}>Three stages. One semester. The same framework used by the world's best accelerators — built for students who want to actually ship.</p>
        </FadeUp>
      </div>

      {programs.map((p, i) => (
        <section key={p.step} style={{ padding: "80px 52px", background: i % 2 === 1 ? "rgba(255,255,255,0.014)" : "transparent" }}>
          <div style={{ maxWidth: 1160, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
            <motion.div initial={{ opacity: 0, x: i % 2 === 0 ? -32 : 32 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }} style={{ order: i % 2 === 0 ? 0 : 1 }}>
              <div style={{ fontSize: 72, fontWeight: 900, color: `${p.color}12`, letterSpacing: -4, lineHeight: 1, marginBottom: -14 }}>{p.step}</div>
              <Tag color={p.color}>{p.label}</Tag>
              <h2 style={{ fontSize: 38, fontWeight: 900, letterSpacing: "-1px", lineHeight: 1.1, marginBottom: 18 }}>{p.title}</h2>
              <p style={{ fontSize: 16, color: "rgba(255,255,255,0.45)", lineHeight: 1.8, marginBottom: 32 }}>{p.desc}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {p.perks.map((perk) => (
                  <motion.div key={perk} whileHover={{ x: 6 }} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 22, height: 22, borderRadius: 6, background: `${p.color}18`, border: `1px solid ${p.color}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: p.color, fontWeight: 800, flexShrink: 0 }}>✓</div>
                    <span style={{ fontSize: 15, color: "rgba(255,255,255,0.6)" }}>{perk}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: i % 2 === 0 ? 32 : -32 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }} style={{ order: i % 2 === 0 ? 1 : 0 }}>
              <div style={{ background: `${p.color}09`, border: `1px solid ${p.color}1e`, borderRadius: 28, padding: "64px 48px", textAlign: "center", position: "relative", overflow: "hidden" }}>
                <Orb x="15%" y="5%" size={220} color={p.color} dur={6 + i} />
                <motion.div animate={{ y: [0, -14, 0], rotate: [0, 5, -5, 0] }} transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
                  style={{ fontSize: 80, lineHeight: 1, marginBottom: 24, position: "relative", zIndex: 1 }}>{p.icon}</motion.div>
                <div style={{ fontSize: 20, fontWeight: 800, color: "#fff", position: "relative", zIndex: 1, marginBottom: 8 }}>{p.title}</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.32)", position: "relative", zIndex: 1 }}>Stage {p.step} of 03</div>
              </div>
            </motion.div>
          </div>
        </section>
      ))}

      <section style={{ padding: "80px 52px 120px" }}>
        <FadeUp>
          <div style={{ maxWidth: 820, margin: "0 auto", background: `${P}10`, border: `1px solid ${P}28`, borderRadius: 28, padding: "60px", textAlign: "center" }}>
            <h2 style={{ fontSize: 36, fontWeight: 900, letterSpacing: "-1.5px", marginBottom: 14 }}>Applications close Feb 14</h2>
            <p style={{ fontSize: 16, color: "rgba(255,255,255,0.4)", marginBottom: 34 }}>Cohort 8 kicks off March 3rd. 30 spots available — apply early.</p>
            <motion.button whileHover={{ scale: 1.04, boxShadow: `0 14px 44px ${P}55` }} whileTap={{ scale: 0.96 }}
              onClick={() => navigate("/about")}
              style={{ background: `linear-gradient(135deg,${P},${O})`, border: "none", borderRadius: 12, padding: "16px 42px", color: "#fff", fontSize: 16, fontWeight: 700, cursor: "pointer" }}>
              Apply for Spring Cohort →
            </motion.button>
          </div>
        </FadeUp>
      </section>
      <Footer />
    </>
  );
}

/* ══════════════════════════════════════════════
   PAST EVENTS
══════════════════════════════════════════════ */
function PastEvents() {
  const [filter, setFilter] = useState("All");
  const cats = ["All", ...Object.keys(catColor)];
  const filtered = filter === "All" ? events : events.filter((e) => e.category === filter);

  return (
    <>
      <div style={{ padding: "80px 52px 44px", maxWidth: 1160, margin: "0 auto" }}>
        <FadeUp>
          <Tag color={O}>Archive</Tag>
          <h1 style={{ fontSize: 54, fontWeight: 900, letterSpacing: "-2.5px", lineHeight: 1.04, marginBottom: 14 }}>Past Events</h1>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.38)", lineHeight: 1.65, maxWidth: 460 }}>Every pitch night, hackathon, speaker session, and workshop — all in one place.</p>
        </FadeUp>

        <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 36 }}>
          {cats.map((c) => (
            <motion.button key={c} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.95 }} onClick={() => setFilter(c)}
              style={{ background: filter === c ? (catColor[c] ?? P) : "rgba(255,255,255,0.04)", border: filter === c ? "none" : "1px solid rgba(255,255,255,0.09)", borderRadius: 8, padding: "7px 16px", fontSize: 13, fontWeight: 700, color: filter === c ? "#fff" : "rgba(255,255,255,0.4)", cursor: "pointer" }}>
              {c}
            </motion.button>
          ))}
        </motion.div>
      </div>

      <div style={{ padding: "0 52px 110px", maxWidth: 1160, margin: "0 auto" }}>
        <AnimatePresence mode="popLayout">
          <motion.div layout style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>
            {filtered.map((e) => (
              <motion.div key={e.id} layout initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }}
                whileHover={{ y: -7, boxShadow: `0 20px 56px rgba(0,0,0,0.4)` }}
                style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 22, overflow: "hidden", cursor: "pointer" }}>
                <div style={{ height: 192, background: `url(${e.img}) center/cover`, position: "relative" }}>
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(8,8,15,0.72),transparent 55%)" }} />
                  <div style={{ position: "absolute", top: 13, left: 13, background: catColor[e.category], borderRadius: 6, padding: "5px 12px", fontSize: 10, fontWeight: 800, color: "#fff", letterSpacing: 0.5 }}>{e.category}</div>
                  <div style={{ position: "absolute", top: 13, right: 13, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(6px)", borderRadius: 6, padding: "5px 10px", fontSize: 11, color: "rgba(255,255,255,0.75)" }}>👥 {e.attendees}</div>
                </div>
                <div style={{ padding: "20px 22px 26px" }}>
                  <div style={{ display: "flex", gap: 10, fontSize: 11, color: "rgba(255,255,255,0.3)", marginBottom: 10 }}>
                    <span>📅 {e.date}</span><span>📍 {e.location}</span>
                  </div>
                  <div style={{ fontWeight: 800, fontSize: 16, lineHeight: 1.25, marginBottom: 10, letterSpacing: "-0.3px" }}>{e.title}</div>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.38)", lineHeight: 1.68, margin: 0 }}>{e.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
      <Footer />
    </>
  );
}

/* ══════════════════════════════════════════════
   ABOUT
══════════════════════════════════════════════ */
function About() {
  const navigate = useNavigate();
  return (
    <>
      <section style={{ padding: "80px 52px 64px", maxWidth: 1160, margin: "0 auto", position: "relative", overflow: "hidden" }}>
        <Orb x="56%" y="-8%" size={460} color={P} dur={8} />
        <FadeUp>
          <Tag color={O}>Our Story</Tag>
          <h1 style={{ fontSize: 56, fontWeight: 900, letterSpacing: "-2.5px", lineHeight: 1.04, marginBottom: 22, maxWidth: 680, position: "relative", zIndex: 1 }}>
            Built by students,<br />for the next generation<br />of founders.
          </h1>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.42)", lineHeight: 1.8, maxWidth: 530, position: "relative", zIndex: 1 }}>
            Nexcell started in a dorm room in 2019 with five students who were tired of entrepreneurship being talked about and never practiced. Five years later, we're the largest startup community on campus.
          </p>
        </FadeUp>
      </section>

      {/* Values */}
      <section style={{ padding: "80px 52px", maxWidth: 1160, margin: "0 auto" }}>
        <FadeUp style={{ marginBottom: 52 }}>
          <Tag color={P}>What We Stand For</Tag>
          <h2 style={{ fontSize: 42, fontWeight: 900, letterSpacing: "-1.5px" }}>Our values.</h2>
        </FadeUp>
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          {values.map((v) => (
            <motion.div key={v.title} variants={fadeUp} whileHover={{ y: -4 }}
              style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 22, padding: "32px 28px", display: "flex", gap: 20 }}>
              <div style={{ fontSize: 28, width: 52, height: 52, background: `${P}14`, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{v.icon}</div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 17, marginBottom: 8 }}>{v.title}</div>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.42)", lineHeight: 1.74, margin: 0 }}>{v.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Timeline */}
      <section style={{ padding: "80px 52px", background: "rgba(255,255,255,0.012)" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <FadeUp style={{ textAlign: "center", marginBottom: 60 }}>
            <Tag color={O}>Timeline</Tag>
            <h2 style={{ fontSize: 42, fontWeight: 900, letterSpacing: "-1.5px" }}>How we got here.</h2>
          </FadeUp>
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 1, background: `linear-gradient(to bottom,transparent,${P}50 20%,${P}50 80%,transparent)`, transform: "translateX(-50%)" }} />
            {milestones.map((m, i) => (
              <motion.div key={m.year} initial={{ opacity: 0, x: i % 2 === 0 ? -22 : 22 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
                style={{ display: "flex", justifyContent: i % 2 === 0 ? "flex-start" : "flex-end", marginBottom: 30, position: "relative" }}>
                <div style={{ width: "43%", background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "18px 22px" }}>
                  <div style={{ fontSize: 13, fontWeight: 800, color: P, marginBottom: 6 }}>{m.year}</div>
                  <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.65, margin: 0 }}>{m.event}</p>
                </div>
                <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", width: 10, height: 10, borderRadius: "50%", background: P, border: "2px solid #08080f", boxShadow: `0 0 14px ${P}99` }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsors */}
      <section style={{ padding: "80px 52px" }}>
        <div style={{ maxWidth: 1160, margin: "0 auto" }}>
          <FadeUp style={{ textAlign: "center", marginBottom: 52 }}>
            <Tag color={P}>Partners & Sponsors</Tag>
            <h2 style={{ fontSize: 40, fontWeight: 900, letterSpacing: "-1.5px" }}>Backed by the best.</h2>
          </FadeUp>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
            style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center" }}>
            {sponsors.map((s) => {
              const tc = s.tier === "Gold" ? "#f59e0b" : s.tier === "Silver" ? "#94a3b8" : "#a16207";
              return (
                <motion.div key={s.name} variants={fadeUp} whileHover={{ y: -3 }}
                  style={{ background: "rgba(255,255,255,0.025)", border: `1px solid ${tc}28`, borderRadius: 14, padding: "18px 32px", textAlign: "center", minWidth: 148 }}>
                  <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 5 }}>{s.name}</div>
                  <div style={{ fontSize: 10, color: tc, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>{s.tier}</div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section style={{ padding: "0 52px 120px" }}>
        <FadeUp>
          <div style={{ maxWidth: 820, margin: "0 auto", background: `linear-gradient(135deg,${P}16,${O}0e)`, border: `1px solid ${P}28`, borderRadius: 28, padding: "60px", textAlign: "center", position: "relative", overflow: "hidden" }}>
            <Orb x="68%" y="-12%" size={260} color={O} dur={9} />
            <div style={{ position: "relative", zIndex: 1 }}>
              <h2 style={{ fontSize: 36, fontWeight: 900, letterSpacing: "-1.5px", marginBottom: 14 }}>Ready to join?</h2>
              <p style={{ fontSize: 16, color: "rgba(255,255,255,0.42)", marginBottom: 32 }}>Applications for Spring 2025 are open. 30 spots. Deadline Feb 14.</p>
              <motion.button whileHover={{ scale: 1.04, boxShadow: `0 14px 44px ${P}55` }} whileTap={{ scale: 0.96 }}
                onClick={() => navigate("/")}
                style={{ background: `linear-gradient(135deg,${P},${O})`, border: "none", borderRadius: 12, padding: "15px 40px", color: "#fff", fontSize: 16, fontWeight: 700, cursor: "pointer" }}>
                Apply Now →
              </motion.button>
            </div>
          </div>
        </FadeUp>
      </section>
      <Footer />
    </>
  );
}

/* ══════════════════════════════════════════════
   TEAM
══════════════════════════════════════════════ */
function Team() {
  const navigate = useNavigate();
  return (
    <>
      <section style={{ padding: "80px 52px 60px", maxWidth: 1160, margin: "0 auto", position: "relative", overflow: "hidden" }}>
        <Orb x="66%" y="0%" size={440} color={CYAN} dur={9} />
        <FadeUp>
          <Tag color={P}>Leadership</Tag>
          <h1 style={{ fontSize: 56, fontWeight: 900, letterSpacing: "-2.5px", lineHeight: 1.04, marginBottom: 18, position: "relative", zIndex: 1 }}>Run by founders,<br />for founders.</h1>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.42)", lineHeight: 1.74, maxWidth: 500, position: "relative", zIndex: 1 }}>Every exec member is an active builder — not just an organiser. They've shipped products, raised money, and failed — which is exactly why they can help you.</p>
        </FadeUp>
      </section>

      <section style={{ padding: "0 52px 90px", maxWidth: 1160, margin: "0 auto" }}>
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
          style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 20 }}>
          {team.map((m) => (
            <motion.div key={m.name} variants={fadeUp} whileHover={{ y: -5, boxShadow: `0 20px 56px ${m.color}12` }}
              style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 22, padding: "32px 28px", display: "flex", gap: 22 }}>
              <motion.div whileHover={{ scale: 1.1, rotate: 7 }}
                style={{ width: 60, height: 60, borderRadius: 16, background: `${m.color}20`, border: `2px solid ${m.color}48`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 800, color: m.color, flexShrink: 0 }}>
                {m.initials}
              </motion.div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 2 }}>{m.name}</div>
                <div style={{ fontSize: 12, color: m.color, fontWeight: 700, marginBottom: 4 }}>{m.role}</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.26)", marginBottom: 12, fontStyle: "italic" }}>{m.major}</div>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.46)", lineHeight: 1.65, margin: 0 }}>{m.bio}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section style={{ padding: "0 52px 120px" }}>
        <FadeUp>
          <div style={{ maxWidth: 820, margin: "0 auto", background: `linear-gradient(135deg,${CYAN}10,${P}0e)`, border: `1px solid ${CYAN}26`, borderRadius: 28, padding: "60px", textAlign: "center", position: "relative", overflow: "hidden" }}>
            <Orb x="70%" y="-12%" size={240} color={CYAN} dur={7} />
            <div style={{ position: "relative", zIndex: 1 }}>
              <div style={{ fontSize: 34, marginBottom: 18 }}>🙋</div>
              <h2 style={{ fontSize: 34, fontWeight: 900, letterSpacing: "-1.5px", marginBottom: 14 }}>Want to join the exec team?</h2>
              <p style={{ fontSize: 15, color: "rgba(255,255,255,0.42)", lineHeight: 1.72, maxWidth: 420, margin: "0 auto 32px" }}>We recruit new exec members every semester. If you're an active member with ideas, apply.</p>
              <motion.button whileHover={{ scale: 1.04, boxShadow: `0 14px 44px ${CYAN}44` }} whileTap={{ scale: 0.96 }}
                onClick={() => navigate("/")}
                style={{ background: `linear-gradient(135deg,${CYAN},${P})`, border: "none", borderRadius: 12, padding: "14px 36px", color: "#fff", fontSize: 16, fontWeight: 700, cursor: "pointer" }}>
                Apply for Exec →
              </motion.button>
            </div>
          </div>
        </FadeUp>
      </section>
      <Footer />
    </>
  );
}

/* ── Router ──────────────────────────────────── */
function AppRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} {...pageAnim}>
        <Routes location={location}>
          <Route path="/"            element={<Home />} />
          <Route path="/programs"    element={<Programs />} />
          <Route path="/past-events" element={<PastEvents />} />
          <Route path="/about"       element={<About />} />
          <Route path="/team"        element={<Team />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

/* ── Root ────────────────────────────────────── */
export function LandingPage() {
  return (
    <MemoryRouter>
      <div id="page-scroll"
        style={{ background: BG, color: "#fff", fontFamily: "system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif", minHeight: "100vh", overflowX: "hidden" }}>
        <Nav />
        <AppRoutes />
      </div>
    </MemoryRouter>
  );
}
