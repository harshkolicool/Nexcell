import { useEffect, useRef, useState, useCallback } from "react";
import { MemoryRouter, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useInView, animate } from "framer-motion";

/* ─── Theme ──────────────────────────────────── */
const P = "#7c3aed";
const O = "#f97316";
const CYAN = "#06b6d4";

/* ─── Variants (fixed: stagger needs hidden state) ── */
const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const pageAnim = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.25, ease: "easeIn" } },
};

/* ─── Data ───────────────────────────────────── */
const events = [
  { id: 1, title: "Nexcell Pitch Night Vol. 7", date: "Nov 14, 2024", location: "Innovation Hall · Room 201", desc: "Eight student teams pitched to a panel of active investors. $5,000 in seed prizes awarded to the top three ventures.", category: "Pitch Night", attendees: 180, img: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80" },
  { id: 2, title: "Startup Weekend Campus Edition", date: "Oct 5–6, 2024", location: "Engineering Block · Maker Lab", desc: "54 hours, 12 teams, 1 winner. Participants went from blank canvas to validated MVP with 15 industry mentors.", category: "Hackathon", attendees: 96, img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80" },
  { id: 3, title: "Inside the Cap Table — VC Fireside", date: "Sep 19, 2024", location: "Business School Auditorium", desc: "Managing partners from two top-tier firms answered candid questions about what gets funded and what founders always get wrong.", category: "Speaker", attendees: 210, img: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80" },
  { id: 4, title: "Go-to-Market Masterclass", date: "Aug 22, 2024", location: "Design Studio B", desc: "Customer discovery, positioning, and acquiring your first 100 users with zero marketing budget.", category: "Workshop", attendees: 52, img: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80" },
  { id: 5, title: "Founder Alumni Mixer", date: "Jul 11, 2024", location: "The Greenhouse Rooftop", desc: "Alumni who've raised funding and launched products came back to share what they wish they'd known earlier.", category: "Networking", attendees: 140, img: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=800&q=80" },
  { id: 6, title: "Spring Demo Day 2024", date: "May 2, 2024", location: "Main Auditorium", desc: "Six cohort teams showcased semester-long ventures to 400+ students, faculty, investors, and press.", category: "Demo Day", attendees: 400, img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80" },
];

const catColor: Record<string, string> = {
  "Pitch Night": P, Hackathon: CYAN, Speaker: "#10b981",
  Workshop: O, Networking: "#f59e0b", "Demo Day": "#f43f5e",
};

const team = [
  { name: "Arjun Mehta", role: "President", major: "CS & Business", bio: "2× founder. Raised pre-seed at 20. Obsessed with fintech for underserved markets.", color: P, initials: "AM" },
  { name: "Sofia Navarro", role: "Vice President", major: "Industrial Design", bio: "Designer turned founder. Believes every great product starts with relentless user empathy.", color: CYAN, initials: "SN" },
  { name: "James Liu", role: "Head of Events", major: "Economics", bio: "Has run 25+ events — from 10-person workshops to 400-seat demo days. Brings the energy.", color: O, initials: "JL" },
  { name: "Priya Sharma", role: "Head of Marketing", major: "Marketing & Comms", bio: "Grew two club socials to 10k followers with zero paid spend. Storyteller at heart.", color: "#10b981", initials: "PS" },
  { name: "Omar Hassan", role: "Head of Partnerships", major: "Business Admin", bio: "Brokered 12 sponsorship and mentorship deals this year. Loves connecting dots.", color: "#f59e0b", initials: "OH" },
  { name: "Lily Chen", role: "Treasurer", major: "Finance", bio: "Every dollar Nexcell spends is intentional — she makes sure of it.", color: "#f43f5e", initials: "LC" },
];

const programs = [
  { step: "01", label: "Ideate", icon: "💡", color: "#f59e0b", title: "Find Your Idea", desc: "Weekly idea jams, customer interview workshops, and validation sprints — before you write a single line of code.", perks: ["Problem-market fit sessions", "Customer interview frameworks", "Weekly accountability groups"] },
  { step: "02", label: "Build", icon: "🔨", color: O, title: "Ship Your MVP", desc: "Structured 8-week build sprints, technical co-founder matching, and maker lab access to turn ideas into working prototypes.", perks: ["Maker lab & hardware access", "Co-founder speed dating", "Weekly build check-ins"] },
  { step: "03", label: "Launch", icon: "🚀", color: P, title: "Go to Market", desc: "Pitch coaching, investor office hours, and a Demo Day mainstage slot. Everything you need to raise your first round.", perks: ["Pitch deck critique sessions", "Investor intro program", "Demo Day mainstage slot"] },
];

const testimonials = [
  { quote: "Nexcell gave me my first co-founder, my first customer, and the confidence to drop my return offer and go all-in.", name: "Keiran Walsh", tag: "Founder, Clearpath AI · Nexcell '22", color: P },
  { quote: "The Pitch Night feedback was brutal and exactly what I needed. We rewrote our deck and closed our pre-seed two months later.", name: "Divya Krishnan", tag: "CEO, Flowly · Nexcell '23", color: O },
  { quote: "I came in with a vague idea and left with a validated product, a team of three, and real users. No other club does that.", name: "Marcus Osei", tag: "CTO, Lumi Health · Nexcell '23", color: CYAN },
];

const values = [
  { icon: "⚡", title: "Bias to Action", desc: "Done beats perfect. Ship something this week and learn from real feedback." },
  { icon: "🤝", title: "Radical Transparency", desc: "We share what's working and what isn't — with each other and the broader community." },
  { icon: "🌍", title: "Build for Impact", desc: "We care about solving real problems, not chasing trends or vanity metrics." },
  { icon: "🔁", title: "Iterate Relentlessly", desc: "Failure is data. Every bad idea teaches you something a textbook never could." },
];

const milestones = [
  { year: "2019", event: "Nexcell founded by 5 students in a dorm room with zero budget." },
  { year: "2020", event: "First Pitch Night held virtually during lockdown — 40 attendees tuned in." },
  { year: "2021", event: "Launched the 3-stage cohort program. Hosted our first official Demo Day." },
  { year: "2022", event: "Crossed 100 active members. First alumni-backed sponsorship secured." },
  { year: "2023", event: "Two cohort startups raised pre-seed funding totalling $1.2M." },
  { year: "2024", event: "240+ members, 38 startups launched, $2.1M raised by alumni." },
];

const sponsors = [
  { name: "TechVentures", tier: "Gold" },
  { name: "BuildLab", tier: "Gold" },
  { name: "Sequoia Scout", tier: "Silver" },
  { name: "Notion", tier: "Silver" },
  { name: "AWS Activate", tier: "Silver" },
  { name: "Figma for Edu", tier: "Bronze" },
];

/* ─── Hooks ──────────────────────────────────── */
function useCountUp(target: number, inView: boolean) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const ctrl = animate(0, target, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate: (v) => setVal(Math.floor(v)),
    });
    return () => ctrl.stop();
  }, [inView, target]);
  return val;
}

/* ─── Shared Components ──────────────────────── */
function Orb({ x, y, size, color, dur }: { x: string; y: string; size: number; color: string; dur: number }) {
  return (
    <motion.div
      style={{ position: "absolute", left: x, top: y, width: size, height: size, borderRadius: "50%", background: `radial-gradient(circle, ${color}2a 0%, transparent 70%)`, pointerEvents: "none", zIndex: 0 }}
      animate={{ y: [0, -28, 0], x: [0, 14, 0], scale: [1, 1.07, 1] }}
      transition={{ duration: dur, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

function StatBox({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const count = useCountUp(value, inView);
  return (
    <div ref={ref} style={{ textAlign: "center", padding: "28px 44px" }}>
      <div style={{ fontSize: 30, fontWeight: 900, letterSpacing: "-1px", color: "#fff" }}>
        {count}{suffix}
      </div>
      <div style={{ fontSize: 12, color: "rgba(255,255,255,0.38)", marginTop: 5, fontWeight: 500, letterSpacing: 0.3 }}>{label}</div>
    </div>
  );
}

/* Scroll-triggered fade-up section */
function FadeUp({ children, delay = 0, style }: { children: React.ReactNode; delay?: number; style?: React.CSSProperties }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={{ hidden: { opacity: 0, y: 36 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] } } }}
      style={style}
    >
      {children}
    </motion.div>
  );
}

/* ─── Nav ────────────────────────────────────── */
function Nav() {
  const navigate = useNavigate();
  const loc = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // listen on the root scroll container
    const onScroll = () => setScrolled(window.scrollY > 24 || document.documentElement.scrollTop > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    // also check the #page-scroll div inside the iframe
    const el = document.getElementById("page-scroll");
    const onElScroll = () => setScrolled((el?.scrollTop ?? 0) > 24);
    el?.addEventListener("scroll", onElScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      el?.removeEventListener("scroll", onElScroll);
    };
  }, []);

  const go = useCallback((path: string) => navigate(path), [navigate]);

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Programs", path: "/programs" },
    { label: "Events", path: "/past-events" },
    { label: "About", path: "/about" },
    { label: "Team", path: "/team" },
  ];

  return (
    <motion.nav
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: "sticky", top: 0, zIndex: 200,
        background: scrolled ? "rgba(9,9,11,0.94)" : "rgba(9,9,11,0.4)",
        backdropFilter: "blur(24px)",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.08)" : "1px solid transparent",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 48px", height: 64,
        transition: "background 0.3s, border-color 0.3s",
      }}
    >
      {/* Logo */}
      <button onClick={() => go("/")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 10, padding: 0 }}>
        <motion.div
          whileHover={{ rotate: 12, scale: 1.1 }}
          style={{ width: 34, height: 34, background: `linear-gradient(135deg,${P},${O})`, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 15, color: "#fff" }}
        >N</motion.div>
        <span style={{ fontWeight: 800, fontSize: 17, color: "#fff", letterSpacing: "-0.4px" }}>Nexcell</span>
        <span style={{ fontSize: 10, color: "rgba(255,255,255,0.22)", fontWeight: 600, letterSpacing: 2, textTransform: "uppercase" }}>Club</span>
      </button>

      {/* Links */}
      <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
        {navLinks.map((l) => {
          const active = loc.pathname === l.path;
          return (
            <button
              key={l.path}
              onClick={() => go(l.path)}
              style={{ background: "none", border: "none", cursor: "pointer", fontSize: 14, fontWeight: active ? 600 : 400, color: active ? "#fff" : "rgba(255,255,255,0.45)", padding: "4px 0", position: "relative" }}
            >
              {l.label}
              {active && (
                <motion.span
                  layoutId="nav-pill"
                  style={{ position: "absolute", inset: 0, background: "rgba(124,58,237,0.15)", borderRadius: 6, zIndex: -1 }}
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
            </button>
          );
        })}
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: `0 6px 24px ${P}55` }}
          whileTap={{ scale: 0.96 }}
          onClick={() => go("/about")}
          style={{ background: `linear-gradient(135deg,${P},${O})`, border: "none", borderRadius: 9, padding: "9px 22px", color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer" }}
        >
          Apply Now
        </motion.button>
      </div>
    </motion.nav>
  );
}

/* ─── Footer ─────────────────────────────────── */
function Footer() {
  const navigate = useNavigate();
  const loc = useLocation();
  return (
    <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "36px 48px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
      <button onClick={() => navigate("/")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 10, padding: 0 }}>
        <div style={{ width: 28, height: 28, background: `linear-gradient(135deg,${P},${O})`, borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 13, color: "#fff" }}>N</div>
        <span style={{ fontWeight: 800, fontSize: 15, color: "#fff" }}>Nexcell</span>
        <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 13 }}>Entrepreneurship Club</span>
      </button>
      <div style={{ fontSize: 12, color: "rgba(255,255,255,0.2)" }}>© 2025 Nexcell. All rights reserved.</div>
      <div style={{ display: "flex", gap: 22 }}>
        {["Instagram", "LinkedIn", "Twitter"].map((s) => (
          <motion.a
            key={s} href="#"
            whileHover={{ color: "#fff", y: -1 }}
            style={{ fontSize: 13, color: "rgba(255,255,255,0.3)", textDecoration: "none", display: "block" }}
          >{s}</motion.a>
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
      <section style={{ minHeight: "90vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "80px 48px", position: "relative", overflow: "hidden" }}>
        <Orb x="6%"  y="8%"  size={560} color={P}    dur={7} />
        <Orb x="64%" y="2%"  size={440} color={O}    dur={9} />
        <Orb x="38%" y="58%" size={320} color={CYAN}  dur={11} />
        {/* Grid overlay */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.018) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.018) 1px,transparent 1px)", backgroundSize: "60px 60px", pointerEvents: "none" }} />

        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 32, background: "rgba(124,58,237,0.12)", border: "1px solid rgba(124,58,237,0.28)", borderRadius: 100, padding: "7px 18px", position: "relative", zIndex: 1 }}
        >
          <motion.span
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ width: 7, height: 7, background: O, borderRadius: "50%", display: "inline-block", boxShadow: `0 0 10px ${O}` }}
          />
          <span style={{ fontSize: 12, fontWeight: 600, color: "#c4b5fd", letterSpacing: 0.2 }}>Now Recruiting · Spring 2025 Cohort Open</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.1, ease: [0.22,1,0.36,1] }}
          style={{ fontSize: "clamp(44px,6vw,78px)", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-2.5px", marginBottom: 26, maxWidth: 860, position: "relative", zIndex: 1 }}
        >
          The club where{" "}
          <motion.span
            animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            style={{ background: `linear-gradient(130deg,${P},#a78bfa,${O},${CYAN},${P})`, backgroundSize: "300%", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
          >student founders</motion.span>
          <br />actually get built.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.2 }}
          style={{ fontSize: 18, color: "rgba(255,255,255,0.48)", lineHeight: 1.75, maxWidth: 520, marginBottom: 48, position: "relative", zIndex: 1 }}
        >
          Nexcell is where entrepreneurship stops being a buzzword and starts being a practice. We ideate, build, and launch — together.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.28 }}
          style={{ display: "flex", gap: 14, marginBottom: 72, position: "relative", zIndex: 1 }}
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: `0 14px 50px ${P}55` }}
            whileTap={{ scale: 0.96 }}
            onClick={() => navigate("/about")}
            style={{ background: `linear-gradient(135deg,${P},${O})`, border: "none", borderRadius: 12, padding: "15px 36px", color: "#fff", fontSize: 16, fontWeight: 700, cursor: "pointer", boxShadow: `0 6px 32px ${P}44` }}
          >Apply to Join →</motion.button>
          <motion.button
            whileHover={{ scale: 1.03, background: "rgba(255,255,255,0.08)" }}
            whileTap={{ scale: 0.96 }}
            onClick={() => navigate("/past-events")}
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: "15px 32px", color: "rgba(255,255,255,0.75)", fontSize: 16, fontWeight: 500, cursor: "pointer" }}
          >See Our Events</motion.button>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.38 }}
          style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 18, display: "flex", overflow: "hidden", position: "relative", zIndex: 1 }}
        >
          {[
            { v: 240, s: "+", l: "Active Members" },
            { v: 3, s: " /yr", l: "Cohorts" },
            { v: 38, s: "", l: "Startups Launched" },
            { v: 2, s: ".1M raised", l: "By Alumni" },
          ].map((stat, i) => (
            <div key={stat.l} style={{ borderRight: i < 3 ? "1px solid rgba(255,255,255,0.07)" : "none" }}>
              <StatBox value={stat.v} suffix={stat.s} label={stat.l} />
            </div>
          ))}
        </motion.div>
      </section>

      {/* ── PROGRAM OVERVIEW ── */}
      <section style={{ padding: "100px 48px", maxWidth: 1140, margin: "0 auto" }}>
        <FadeUp style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", color: O, marginBottom: 14 }}>How It Works</div>
          <h2 style={{ fontSize: 44, fontWeight: 900, letterSpacing: "-1.5px", lineHeight: 1.1, marginBottom: 16 }}>From spark to startup<br />in one semester.</h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.4)", maxWidth: 420, margin: "0 auto" }}>Three stages. Structured accountability. Real outcomes.</p>
        </FadeUp>

        <motion.div
          variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }}
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 22 }}
        >
          {programs.map((p) => (
            <motion.div
              key={p.step}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              onClick={() => navigate("/programs")}
              style={{ background: "rgba(255,255,255,0.025)", border: `1px solid ${p.color}30`, borderRadius: 22, padding: "36px 30px", cursor: "pointer", position: "relative", overflow: "hidden" }}
            >
              {/* Big decorative step number behind content */}
              <div aria-hidden style={{ position: "absolute", bottom: -12, right: 8, fontSize: 100, fontWeight: 900, lineHeight: 1, color: `${p.color}0e`, letterSpacing: -6, userSelect: "none", pointerEvents: "none" }}>{p.step}</div>

              <div style={{ width: 52, height: 52, background: `${p.color}18`, border: `1px solid ${p.color}33`, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, marginBottom: 22 }}>{p.icon}</div>

              <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: 3.5, textTransform: "uppercase", color: p.color, marginBottom: 10 }}>{p.label}</div>
              <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: "-0.4px", marginBottom: 12, lineHeight: 1.2 }}>{p.title}</div>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", lineHeight: 1.7, margin: 0 }}>{p.desc}</p>

              <div style={{ marginTop: 22, fontSize: 13, color: p.color, fontWeight: 600 }}>Learn more →</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── RECENT EVENTS ── */}
      <section style={{ padding: "100px 48px", background: "linear-gradient(180deg,#09090b 0%,rgba(124,58,237,0.04) 45%,rgba(249,115,22,0.03) 75%,#09090b 100%)" }}>
        <div style={{ maxWidth: 1140, margin: "0 auto" }}>
          <FadeUp>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 52 }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", color: O, marginBottom: 14 }}>Recent Events</div>
                <h2 style={{ fontSize: 44, fontWeight: 900, letterSpacing: "-1.5px", lineHeight: 1.1 }}>Pitch nights.<br />Hackathons. Firesides.</h2>
              </div>
              <motion.button
                whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                onClick={() => navigate("/past-events")}
                style={{ background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.28)", borderRadius: 10, padding: "11px 24px", color: "#fb923c", fontSize: 14, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap" }}
              >View All →</motion.button>
            </div>
          </FadeUp>

          <motion.div
            variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
            style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}
          >
            {events.slice(0, 3).map((e) => (
              <motion.div
                key={e.id} variants={fadeUp}
                whileHover={{ y: -6 }}
                onClick={() => navigate("/past-events")}
                style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, overflow: "hidden", cursor: "pointer" }}
              >
                <div style={{ height: 156, background: `url(${e.img}) center/cover`, position: "relative" }}>
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(9,9,11,0.7),transparent 60%)" }} />
                  <div style={{ position: "absolute", top: 12, left: 12, background: catColor[e.category], borderRadius: 6, padding: "4px 10px", fontSize: 10, fontWeight: 800, color: "#fff", letterSpacing: 0.3 }}>{e.category}</div>
                </div>
                <div style={{ padding: "18px 20px 22px" }}>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.32)", marginBottom: 8 }}>{e.date}</div>
                  <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 8, lineHeight: 1.3 }}>{e.title}</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.28)" }}>👥 {e.attendees} attended</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ padding: "100px 48px" }}>
        <div style={{ maxWidth: 1140, margin: "0 auto" }}>
          <FadeUp style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", color: P, marginBottom: 14 }}>Member Stories</div>
            <h2 style={{ fontSize: 42, fontWeight: 900, letterSpacing: "-1.2px" }}>Built here. Launched from here.</h2>
          </FadeUp>
          <motion.div
            variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
            style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 22 }}
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.name} variants={fadeUp}
                whileHover={{ y: -5 }}
                style={{ background: "rgba(255,255,255,0.025)", border: `1px solid ${t.color}22`, borderRadius: 20, padding: "30px 26px" }}
              >
                <div style={{ fontSize: 38, color: t.color, opacity: 0.45, lineHeight: 1, marginBottom: 14, fontFamily: "Georgia, serif" }}>"</div>
                <p style={{ fontSize: 15, lineHeight: 1.8, color: "rgba(255,255,255,0.72)", marginBottom: 22, fontStyle: "italic" }}>{t.quote}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: "50%", background: `${t.color}22`, border: `1.5px solid ${t.color}55`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: t.color, flexShrink: 0 }}>{t.name.split(" ").map((w) => w[0]).join("")}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{t.name}</div>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", marginTop: 2 }}>{t.tag}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── APPLY CTA ── */}
      <section style={{ padding: "80px 48px 120px" }}>
        <FadeUp>
          <motion.div
            whileHover={{ boxShadow: `0 32px 80px ${P}20` }}
            style={{ maxWidth: 840, margin: "0 auto", textAlign: "center", background: `linear-gradient(135deg,${P}18,rgba(249,115,22,0.1))`, border: `1px solid ${P}30`, borderRadius: 30, padding: "76px 56px", position: "relative", overflow: "hidden" }}
          >
            <Orb x="68%" y="-15%" size={280} color={O} dur={8} />
            <Orb x="-8%" y="55%" size={260} color={P} dur={10} />
            <div style={{ position: "relative", zIndex: 1 }}>
              <div style={{ display: "inline-block", background: `${O}20`, border: `1px solid ${O}40`, borderRadius: 8, padding: "6px 14px", fontSize: 12, color: "#fb923c", fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: 26 }}>Spring 2025 · Applications Open</div>
              <h2 style={{ fontSize: 46, fontWeight: 900, letterSpacing: "-2px", lineHeight: 1.06, marginBottom: 18 }}>Ready to build<br />something real?</h2>
              <p style={{ fontSize: 16, color: "rgba(255,255,255,0.48)", lineHeight: 1.7, maxWidth: 460, margin: "0 auto 40px" }}>We accept ambitious students at any stage — half-baked idea, side project, or just the drive to figure it out.</p>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", marginBottom: 20 }}>
                <input
                  placeholder="Your university email"
                  style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.13)", borderRadius: 10, padding: "14px 20px", fontSize: 15, color: "#fff", outline: "none", width: 270 }}
                />
                <motion.button
                  whileHover={{ scale: 1.04, boxShadow: `0 8px 32px ${P}55` }}
                  whileTap={{ scale: 0.96 }}
                  style={{ background: `linear-gradient(135deg,${P},${O})`, border: "none", borderRadius: 10, padding: "14px 26px", color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap" }}
                >Apply Now →</motion.button>
              </div>
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.22)" }}>No prior experience required · Rolling admissions · 3 cohorts per year</p>
            </div>
          </motion.div>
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
      <div style={{ padding: "72px 48px 48px", maxWidth: 1140, margin: "0 auto", position: "relative", overflow: "hidden" }}>
        <Orb x="65%" y="-5%" size={400} color={O} dur={8} />
        <FadeUp>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", color: O, marginBottom: 14 }}>Curriculum</div>
          <h1 style={{ fontSize: 54, fontWeight: 900, letterSpacing: "-2.5px", lineHeight: 1.05, marginBottom: 18 }}>The Nexcell Program</h1>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.44)", lineHeight: 1.7, maxWidth: 500 }}>Three stages. One semester. The same framework used by the world's best accelerators — built for students who want to actually ship.</p>
        </FadeUp>
      </div>

      {programs.map((p, i) => (
        <section key={p.step} style={{ padding: "80px 48px", background: i % 2 === 1 ? "rgba(255,255,255,0.015)" : "transparent" }}>
          <div style={{ maxWidth: 1140, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
            {/* Text side */}
            <motion.div
              initial={{ opacity: 0, x: i % 2 === 0 ? -36 : 36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              style={{ order: i % 2 === 0 ? 0 : 1 }}
            >
              <div style={{ fontSize: 68, fontWeight: 900, color: `${p.color}14`, letterSpacing: -4, lineHeight: 1, marginBottom: -16 }}>{p.step}</div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3.5, textTransform: "uppercase", color: p.color, marginBottom: 12 }}>{p.label}</div>
              <h2 style={{ fontSize: 36, fontWeight: 900, letterSpacing: "-1px", lineHeight: 1.12, marginBottom: 18 }}>{p.title}</h2>
              <p style={{ fontSize: 16, color: "rgba(255,255,255,0.48)", lineHeight: 1.78, marginBottom: 32 }}>{p.desc}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {p.perks.map((perk) => (
                  <motion.div key={perk} whileHover={{ x: 5 }} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 22, height: 22, borderRadius: 6, background: `${p.color}20`, border: `1px solid ${p.color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: p.color, fontWeight: 800, flexShrink: 0 }}>✓</div>
                    <span style={{ fontSize: 15, color: "rgba(255,255,255,0.62)" }}>{perk}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Visual side */}
            <motion.div
              initial={{ opacity: 0, x: i % 2 === 0 ? 36 : -36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              style={{ order: i % 2 === 0 ? 1 : 0 }}
            >
              <div style={{ background: `${p.color}0a`, border: `1px solid ${p.color}20`, borderRadius: 28, padding: "60px 48px", textAlign: "center", position: "relative", overflow: "hidden" }}>
                <Orb x="15%" y="5%" size={220} color={p.color} dur={6 + i} />
                <motion.div
                  animate={{ y: [0, -14, 0], rotate: [0, 6, -6, 0] }}
                  transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
                  style={{ fontSize: 76, lineHeight: 1, marginBottom: 22, position: "relative", zIndex: 1 }}
                >{p.icon}</motion.div>
                <div style={{ fontSize: 20, fontWeight: 800, color: "#fff", position: "relative", zIndex: 1, marginBottom: 8 }}>{p.title}</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.36)", position: "relative", zIndex: 1 }}>Stage {p.step} of 03</div>
              </div>
            </motion.div>
          </div>
        </section>
      ))}

      <section style={{ padding: "80px 48px 110px" }}>
        <FadeUp>
          <div style={{ maxWidth: 820, margin: "0 auto", background: `${P}12`, border: `1px solid ${P}30`, borderRadius: 26, padding: "56px", textAlign: "center" }}>
            <h2 style={{ fontSize: 36, fontWeight: 900, letterSpacing: "-1px", marginBottom: 14 }}>Applications close Feb 14</h2>
            <p style={{ fontSize: 16, color: "rgba(255,255,255,0.42)", marginBottom: 32 }}>Cohort 8 kicks off March 3rd. 30 spots available — apply early.</p>
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: `0 12px 40px ${P}55` }}
              whileTap={{ scale: 0.96 }}
              onClick={() => navigate("/about")}
              style={{ background: `linear-gradient(135deg,${P},${O})`, border: "none", borderRadius: 12, padding: "15px 40px", color: "#fff", fontSize: 16, fontWeight: 700, cursor: "pointer" }}
            >Apply for Spring Cohort →</motion.button>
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
      <div style={{ padding: "72px 48px 40px", maxWidth: 1140, margin: "0 auto" }}>
        <FadeUp>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", color: O, marginBottom: 14 }}>Archive</div>
          <h1 style={{ fontSize: 52, fontWeight: 900, letterSpacing: "-2px", lineHeight: 1.05, marginBottom: 14 }}>Past Events</h1>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.4)", lineHeight: 1.6, maxWidth: 480 }}>Every pitch night, hackathon, speaker session, and workshop — all in one place.</p>
        </FadeUp>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 36 }}
        >
          {cats.map((c) => (
            <motion.button
              key={c}
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(c)}
              style={{
                background: filter === c ? (catColor[c] ?? `linear-gradient(135deg,${P},${O})`) : "rgba(255,255,255,0.04)",
                border: filter === c ? "none" : "1px solid rgba(255,255,255,0.1)",
                borderRadius: 8, padding: "7px 16px", fontSize: 13, fontWeight: 700,
                color: filter === c ? "#fff" : "rgba(255,255,255,0.42)", cursor: "pointer",
              }}
            >{c}</motion.button>
          ))}
        </motion.div>
      </div>

      <div style={{ padding: "0 48px 100px", maxWidth: 1140, margin: "0 auto" }}>
        <AnimatePresence mode="popLayout">
          <motion.div layout style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>
            {filtered.map((e) => (
              <motion.div
                key={e.id} layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                whileHover={{ y: -6 }}
                style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 22, overflow: "hidden", cursor: "pointer" }}
              >
                <div style={{ height: 188, background: `url(${e.img}) center/cover`, position: "relative" }}>
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(9,9,11,0.68),transparent 60%)" }} />
                  <div style={{ position: "absolute", top: 13, left: 13, background: catColor[e.category], borderRadius: 6, padding: "5px 11px", fontSize: 10, fontWeight: 800, color: "#fff", letterSpacing: 0.3 }}>{e.category}</div>
                  <div style={{ position: "absolute", top: 13, right: 13, background: "rgba(0,0,0,0.52)", backdropFilter: "blur(6px)", borderRadius: 6, padding: "5px 10px", fontSize: 11, color: "rgba(255,255,255,0.78)" }}>👥 {e.attendees}</div>
                </div>
                <div style={{ padding: "20px 22px 26px" }}>
                  <div style={{ display: "flex", gap: 10, fontSize: 11, color: "rgba(255,255,255,0.32)", marginBottom: 10 }}>
                    <span>📅 {e.date}</span><span>📍 {e.location}</span>
                  </div>
                  <div style={{ fontWeight: 800, fontSize: 16, lineHeight: 1.25, marginBottom: 10, letterSpacing: "-0.3px" }}>{e.title}</div>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", lineHeight: 1.65, margin: 0 }}>{e.desc}</p>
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
      {/* Header */}
      <section style={{ padding: "80px 48px 60px", maxWidth: 1140, margin: "0 auto", position: "relative", overflow: "hidden" }}>
        <Orb x="58%" y="-8%" size={440} color={P} dur={8} />
        <FadeUp>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", color: O, marginBottom: 14 }}>Our Story</div>
          <h1 style={{ fontSize: 54, fontWeight: 900, letterSpacing: "-2.5px", lineHeight: 1.05, marginBottom: 20, maxWidth: 700, position: "relative", zIndex: 1 }}>
            Built by students,<br />for the next generation<br />of founders.
          </h1>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.44)", lineHeight: 1.78, maxWidth: 540, position: "relative", zIndex: 1 }}>
            Nexcell started in a dorm room in 2019 with five students who were tired of entrepreneurship being talked about and never practiced. Five years later, we're the largest startup community on campus.
          </p>
        </FadeUp>
      </section>

      {/* Values */}
      <section style={{ padding: "80px 48px", maxWidth: 1140, margin: "0 auto" }}>
        <FadeUp style={{ marginBottom: 48 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", color: P, marginBottom: 14 }}>What We Stand For</div>
          <h2 style={{ fontSize: 40, fontWeight: 900, letterSpacing: "-1px" }}>Our values.</h2>
        </FadeUp>
        <motion.div
          variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}
        >
          {values.map((v) => (
            <motion.div
              key={v.title} variants={fadeUp}
              whileHover={{ y: -4 }}
              style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, padding: "30px 28px", display: "flex", gap: 20, alignItems: "flex-start" }}
            >
              <div style={{ fontSize: 30, width: 54, height: 54, background: `${P}14`, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{v.icon}</div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 17, marginBottom: 8 }}>{v.title}</div>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.44)", lineHeight: 1.72, margin: 0 }}>{v.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Timeline */}
      <section style={{ padding: "80px 48px", background: "rgba(255,255,255,0.012)" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <FadeUp style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", color: O, marginBottom: 14 }}>Timeline</div>
            <h2 style={{ fontSize: 40, fontWeight: 900, letterSpacing: "-1px" }}>How we got here.</h2>
          </FadeUp>
          <div style={{ position: "relative" }}>
            {/* Center line */}
            <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 1, background: `linear-gradient(to bottom,transparent,${P}50,transparent)`, transform: "translateX(-50%)" }} />
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                style={{ display: "flex", justifyContent: i % 2 === 0 ? "flex-start" : "flex-end", marginBottom: 28, position: "relative" }}
              >
                <div style={{ width: "43%", background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "18px 22px" }}>
                  <div style={{ fontSize: 13, fontWeight: 800, color: P, marginBottom: 6 }}>{m.year}</div>
                  <p style={{ fontSize: 14, color: "rgba(255,255,255,0.52)", lineHeight: 1.62, margin: 0 }}>{m.event}</p>
                </div>
                {/* Dot on timeline */}
                <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", width: 10, height: 10, borderRadius: "50%", background: P, border: "2px solid #09090b", boxShadow: `0 0 14px ${P}90` }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsors */}
      <section style={{ padding: "80px 48px" }}>
        <div style={{ maxWidth: 1140, margin: "0 auto" }}>
          <FadeUp style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", color: P, marginBottom: 14 }}>Partners & Sponsors</div>
            <h2 style={{ fontSize: 38, fontWeight: 900, letterSpacing: "-1px" }}>Backed by the best.</h2>
          </FadeUp>
          <motion.div
            variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
            style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center" }}
          >
            {sponsors.map((s) => {
              const tierColor = s.tier === "Gold" ? "#f59e0b" : s.tier === "Silver" ? "#94a3b8" : "#a16207";
              return (
                <motion.div
                  key={s.name} variants={fadeUp}
                  whileHover={{ y: -3 }}
                  style={{ background: "rgba(255,255,255,0.025)", border: `1px solid ${tierColor}30`, borderRadius: 14, padding: "18px 30px", textAlign: "center", minWidth: 145 }}
                >
                  <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 5 }}>{s.name}</div>
                  <div style={{ fontSize: 10, color: tierColor, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>{s.tier}</div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Apply CTA */}
      <section style={{ padding: "0 48px 110px" }}>
        <FadeUp>
          <div style={{ maxWidth: 820, margin: "0 auto", background: `linear-gradient(135deg,${P}18,${O}10)`, border: `1px solid ${P}28`, borderRadius: 26, padding: "60px", textAlign: "center", position: "relative", overflow: "hidden" }}>
            <Orb x="70%" y="-10%" size={260} color={O} dur={9} />
            <div style={{ position: "relative", zIndex: 1 }}>
              <h2 style={{ fontSize: 36, fontWeight: 900, letterSpacing: "-1px", marginBottom: 14 }}>Ready to join?</h2>
              <p style={{ fontSize: 16, color: "rgba(255,255,255,0.44)", marginBottom: 32 }}>Applications for Spring 2025 are open now. 30 spots. Apply before Feb 14.</p>
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: `0 12px 40px ${P}55` }}
                whileTap={{ scale: 0.96 }}
                onClick={() => navigate("/")}
                style={{ background: `linear-gradient(135deg,${P},${O})`, border: "none", borderRadius: 12, padding: "15px 38px", color: "#fff", fontSize: 16, fontWeight: 700, cursor: "pointer" }}
              >Apply Now →</motion.button>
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
      <section style={{ padding: "80px 48px 60px", maxWidth: 1140, margin: "0 auto", position: "relative", overflow: "hidden" }}>
        <Orb x="68%" y="0%" size={420} color={CYAN} dur={9} />
        <FadeUp>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", color: P, marginBottom: 14 }}>Leadership</div>
          <h1 style={{ fontSize: 54, fontWeight: 900, letterSpacing: "-2.5px", lineHeight: 1.05, marginBottom: 18, position: "relative", zIndex: 1 }}>Run by founders,<br />for founders.</h1>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.44)", lineHeight: 1.72, maxWidth: 510, position: "relative", zIndex: 1 }}>Every exec member is an active builder — not just an organiser. They've shipped products, raised money, and failed — which is exactly why they can help you.</p>
        </FadeUp>
      </section>

      <section style={{ padding: "0 48px 80px", maxWidth: 1140, margin: "0 auto" }}>
        <motion.div
          variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
          style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 22 }}
        >
          {team.map((m) => (
            <motion.div
              key={m.name} variants={fadeUp}
              whileHover={{ y: -5 }}
              style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 22, padding: "32px 28px", display: "flex", gap: 22, alignItems: "flex-start" }}
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 6 }}
                style={{ width: 60, height: 60, borderRadius: 16, background: `${m.color}22`, border: `2px solid ${m.color}50`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 800, color: m.color, flexShrink: 0 }}
              >{m.initials}</motion.div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 2 }}>{m.name}</div>
                <div style={{ fontSize: 12, color: m.color, fontWeight: 700, marginBottom: 4, letterSpacing: 0.2 }}>{m.role}</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.28)", marginBottom: 12, fontStyle: "italic" }}>{m.major}</div>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.48)", lineHeight: 1.65, margin: 0 }}>{m.bio}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Join exec CTA */}
      <section style={{ padding: "0 48px 110px" }}>
        <FadeUp>
          <div style={{ maxWidth: 820, margin: "0 auto", background: `linear-gradient(135deg,${CYAN}12,${P}10)`, border: `1px solid ${CYAN}28`, borderRadius: 26, padding: "60px", textAlign: "center", position: "relative", overflow: "hidden" }}>
            <Orb x="72%" y="-10%" size={240} color={CYAN} dur={7} />
            <div style={{ position: "relative", zIndex: 1 }}>
              <div style={{ fontSize: 34, marginBottom: 18 }}>🙋</div>
              <h2 style={{ fontSize: 34, fontWeight: 900, letterSpacing: "-1px", marginBottom: 14 }}>Want to join the exec team?</h2>
              <p style={{ fontSize: 15, color: "rgba(255,255,255,0.44)", lineHeight: 1.7, maxWidth: 440, margin: "0 auto 32px" }}>We recruit new exec members every semester. If you're an active member with ideas, apply.</p>
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: `0 12px 40px ${CYAN}44` }}
                whileTap={{ scale: 0.96 }}
                onClick={() => navigate("/")}
                style={{ background: `linear-gradient(135deg,${CYAN},${P})`, border: "none", borderRadius: 12, padding: "14px 34px", color: "#fff", fontSize: 16, fontWeight: 700, cursor: "pointer" }}
              >Apply for Exec →</motion.button>
            </div>
          </div>
        </FadeUp>
      </section>

      <Footer />
    </>
  );
}

/* ══════════════════════════════════════════════
   ROUTER — fixed AnimatePresence with location key
══════════════════════════════════════════════ */
function AppRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} {...pageAnim} style={{ minHeight: "100vh" }}>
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

/* ─── Root ───────────────────────────────────── */
export function LandingPage() {
  return (
    <MemoryRouter>
      <div
        id="page-scroll"
        style={{ background: "#09090b", color: "#fff", fontFamily: "system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif", minHeight: "100vh", overflowX: "hidden" }}
      >
        <Nav />
        <AppRoutes />
      </div>
    </MemoryRouter>
  );
}
