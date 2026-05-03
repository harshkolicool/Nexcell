import { MemoryRouter, Routes, Route, useNavigate } from "react-router-dom";

const PURPLE = "#7c3aed";
const ORANGE = "#f97316";
const AMBER = "#fbbf24";

const events = [
  {
    id: 1,
    title: "Nexcell Pitch Night Vol. 7",
    date: "Nov 14, 2024",
    location: "Innovation Hall · Room 201",
    description:
      "Eight student teams took the stage to pitch their ventures to a panel of active investors and serial entrepreneurs. $5,000 in seed prizes awarded.",
    category: "Pitch Competition",
    attendees: 180,
    highlight: true,
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80",
  },
  {
    id: 2,
    title: "Startup Weekend Campus Edition",
    date: "Oct 5–6, 2024",
    location: "Engineering Block · Maker Lab",
    description:
      "54 hours, 12 teams, 1 winning product. Participants went from blank canvas to validated MVP with mentorship from 15 industry coaches.",
    category: "Hackathon",
    attendees: 96,
    highlight: false,
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
  },
  {
    id: 3,
    title: "Inside the Cap Table — VC Fireside",
    date: "Sep 19, 2024",
    location: "Business School Auditorium",
    description:
      "Managing partners from two top-tier VC firms answered candid questions about what gets funded, what doesn't, and what founders always get wrong.",
    category: "Speaker Event",
    attendees: 210,
    highlight: false,
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80",
  },
  {
    id: 4,
    title: "Go-to-Market Masterclass",
    date: "Aug 22, 2024",
    location: "Design Studio B",
    description:
      "A hands-on workshop on customer discovery, positioning, and acquiring your first 100 users without a marketing budget.",
    category: "Workshop",
    attendees: 52,
    highlight: false,
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
  },
  {
    id: 5,
    title: "Founder Alumni Mixer",
    date: "Jul 11, 2024",
    location: "The Greenhouse Rooftop",
    description:
      "Nexcell alumni who've gone on to raise funding, launch products, and build teams came back to share what they wish they'd known earlier.",
    category: "Networking",
    attendees: 140,
    highlight: false,
    image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=800&q=80",
  },
  {
    id: 6,
    title: "Spring Demo Day 2024",
    date: "May 2, 2024",
    location: "Main Auditorium",
    description:
      "Our biggest showcase of the year. Six cohort teams presented semester-long projects to 400+ students, faculty, investors, and press.",
    category: "Demo Day",
    attendees: 400,
    highlight: false,
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
  },
];

const team = [
  { name: "Arjun Mehta", role: "President", bio: "2x founder. Raised pre-seed for his last venture at 20.", initials: "AM", color: PURPLE },
  { name: "Sofia Navarro", role: "Vice President", bio: "Product designer obsessed with turning complex ideas into simple experiences.", initials: "SN", color: "#0ea5e9" },
  { name: "James Liu", role: "Head of Events", bio: "Has run 25+ events — from 10-person workshops to 400-seat demo days.", initials: "JL", color: ORANGE },
  { name: "Priya Sharma", role: "Head of Marketing", bio: "Grew two club socials from 0 to 10k followers with zero paid spend.", initials: "PS", color: "#10b981" },
  { name: "Omar Hassan", role: "Head of Partnerships", bio: "Brokered sponsorships and mentorship deals with 12 companies this year.", initials: "OH", color: AMBER },
  { name: "Lily Chen", role: "Treasurer", bio: "Finance nerd who keeps Nexcell running sustainably — every dollar earns its place.", initials: "LC", color: "#f43f5e" },
];

const programs = [
  {
    step: "01",
    label: "Ideate",
    title: "Find Your Idea",
    desc: "Weekly idea jams, customer interview workshops, and validation sprints help you discover a problem worth solving.",
    icon: "💡",
    color: AMBER,
  },
  {
    step: "02",
    label: "Build",
    title: "Build Your MVP",
    desc: "Structured build sprints, technical co-founder matching, and access to our maker lab turn ideas into working prototypes.",
    icon: "🔨",
    color: ORANGE,
  },
  {
    step: "03",
    label: "Launch",
    title: "Launch & Raise",
    desc: "Pitch coaching, investor introductions, and our Demo Day stage give you everything you need to go to market.",
    icon: "🚀",
    color: PURPLE,
  },
];

const testimonials = [
  {
    quote: "Nexcell gave me my first co-founder, my first customer, and the confidence to drop my internship offer and go all-in.",
    name: "Keiran Walsh",
    tag: "Founder, Clearpath AI · Nexcell '22",
    color: PURPLE,
  },
  {
    quote: "The Pitch Night feedback was brutal and exactly what I needed. We rewrote our deck and closed our pre-seed two months later.",
    name: "Divya Krishnan",
    tag: "CEO, Flowly · Nexcell '23",
    color: ORANGE,
  },
  {
    quote: "I came in with a vague idea and left with a validated product, a team of three, and real users. No other club does that.",
    name: "Marcus Osei",
    tag: "CTO, Lumi Health · Nexcell '23",
    color: "#0ea5e9",
  },
];

const catStyle: Record<string, { bg: string; text: string }> = {
  "Pitch Competition": { bg: "#7c3aed", text: "#fff" },
  Hackathon: { bg: "#0ea5e9", text: "#fff" },
  "Speaker Event": { bg: "#10b981", text: "#fff" },
  Workshop: { bg: "#f97316", text: "#fff" },
  Networking: { bg: "#fbbf24", text: "#000" },
  "Demo Day": { bg: "#f43f5e", text: "#fff" },
};

function Nav({ backTo }: { backTo?: string }) {
  const navigate = useNavigate();
  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 200,
      background: "rgba(9,9,11,0.88)", backdropFilter: "blur(20px)",
      borderBottom: "1px solid rgba(255,255,255,0.07)",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 52px", height: 66,
    }}>
      <button onClick={() => navigate("/")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 34, height: 34,
          background: `linear-gradient(135deg, ${PURPLE}, ${ORANGE})`,
          borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 900, fontSize: 15, color: "#fff", letterSpacing: -0.5,
        }}>N</div>
        <span style={{ fontWeight: 800, fontSize: 17, color: "#fff", letterSpacing: "-0.5px" }}>Nexcell</span>
        <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", fontWeight: 500, letterSpacing: 1, textTransform: "uppercase", marginLeft: 2 }}>Club</span>
      </button>

      <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
        {[
          { label: "Programs", id: "programs" },
          { label: "Events", id: "events" },
          { label: "Team", id: "team" },
        ].map(item => (
          <button key={item.id} onClick={() => {
            navigate("/");
            setTimeout(() => document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" }), 60);
          }} style={{
            background: "none", border: "none", cursor: "pointer",
            color: "rgba(255,255,255,0.55)", fontSize: 14, fontWeight: 500,
          }}
            onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
            onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.55)")}
          >{item.label}</button>
        ))}
        <button onClick={() => document.getElementById("join")?.scrollIntoView({ behavior: "smooth" })} style={{
          background: `linear-gradient(135deg, ${PURPLE}, ${ORANGE})`,
          border: "none", borderRadius: 9, padding: "9px 22px",
          color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer",
          letterSpacing: "-0.2px",
        }}>Apply Now</button>
      </div>
    </nav>
  );
}

function HomePage() {
  const navigate = useNavigate();

  return (
    <div style={{ background: "#09090b", color: "#fff", fontFamily: "system-ui,-apple-system,sans-serif" }}>
      <Nav />

      {/* ── HERO ── */}
      <section style={{
        minHeight: "92vh", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        padding: "80px 52px", textAlign: "center", position: "relative", overflow: "hidden",
      }}>
        {/* Gradient blobs */}
        <div style={{ position: "absolute", top: "10%", left: "15%", width: 500, height: 500, background: `radial-gradient(circle, ${PURPLE}22 0%, transparent 65%)`, pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "30%", right: "10%", width: 400, height: 400, background: `radial-gradient(circle, ${ORANGE}18 0%, transparent 65%)`, pointerEvents: "none" }} />

        {/* Badge */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 32,
          background: "rgba(124,58,237,0.12)", border: "1px solid rgba(124,58,237,0.3)",
          borderRadius: 100, padding: "6px 18px",
        }}>
          <span style={{ width: 7, height: 7, background: ORANGE, borderRadius: "50%", display: "inline-block", boxShadow: `0 0 8px ${ORANGE}` }} />
          <span style={{ fontSize: 12, fontWeight: 600, color: "#c4b5fd", letterSpacing: 0.3 }}>Now recruiting · Spring 2025 Cohort Open</span>
        </div>

        <h1 style={{
          fontSize: "clamp(44px, 6.5vw, 78px)", fontWeight: 900,
          lineHeight: 1.05, letterSpacing: "-2.5px", marginBottom: 28, maxWidth: 860,
        }}>
          The club where{" "}
          <span style={{
            background: `linear-gradient(130deg, ${PURPLE}, #a78bfa, ${ORANGE})`,
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>student founders</span>
          <br />
          actually get built.
        </h1>

        <p style={{
          fontSize: 18, color: "rgba(255,255,255,0.5)", lineHeight: 1.75,
          maxWidth: 560, marginBottom: 52,
        }}>
          Nexcell is where entrepreneurship stops being a buzzword and starts being a
          practice. We ideate, build, and launch — together.
        </p>

        <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 80 }}>
          <button onClick={() => document.getElementById("join")?.scrollIntoView({ behavior: "smooth" })} style={{
            background: `linear-gradient(135deg, ${PURPLE}, ${ORANGE})`,
            border: "none", borderRadius: 12, padding: "15px 36px",
            color: "#fff", fontSize: 16, fontWeight: 700, cursor: "pointer",
            boxShadow: `0 8px 40px ${PURPLE}44`,
          }}>Apply to Join →</button>
          <button onClick={() => navigate("/past-events")} style={{
            background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 12, padding: "15px 32px",
            color: "rgba(255,255,255,0.75)", fontSize: 16, fontWeight: 500, cursor: "pointer",
          }}>See Our Events</button>
        </div>

        {/* Stats */}
        <div style={{
          display: "flex", gap: 0,
          background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: 20, overflow: "hidden",
        }}>
          {[
            { v: "240+", l: "Active Members" },
            { v: "3", l: "Cohorts / Year" },
            { v: "38", l: "Startups Launched" },
            { v: "$2.1M", l: "Raised by Alumni" },
          ].map((s, i) => (
            <div key={s.l} style={{
              padding: "28px 44px", textAlign: "center",
              borderRight: i < 3 ? "1px solid rgba(255,255,255,0.07)" : "none",
            }}>
              <div style={{
                fontSize: 30, fontWeight: 900, letterSpacing: "-1px",
                background: `linear-gradient(135deg, #fff, rgba(255,255,255,0.6))`,
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>{s.v}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", marginTop: 4, fontWeight: 500 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROGRAMS ── */}
      <section id="programs" style={{ padding: "100px 52px", maxWidth: 1140, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 72 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", color: ORANGE, marginBottom: 14 }}>How It Works</div>
          <h2 style={{ fontSize: 44, fontWeight: 900, letterSpacing: "-1.5px", lineHeight: 1.1 }}>
            From spark to startup —<br />in one semester.
          </h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.45)", marginTop: 16, maxWidth: 460, margin: "16px auto 0" }}>
            Our three-stage program gives you the framework, community, and accountability to go from zero to launched.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
          {programs.map((p, i) => (
            <div key={p.step} style={{
              background: "rgba(255,255,255,0.02)", border: `1px solid ${p.color}33`,
              borderRadius: 24, padding: "40px 36px", position: "relative", overflow: "hidden",
            }}>
              <div style={{
                position: "absolute", top: -20, right: -12,
                fontSize: 96, fontWeight: 900, color: `${p.color}10`,
                lineHeight: 1, letterSpacing: -4,
              }}>{p.step}</div>
              <div style={{
                width: 56, height: 56, background: `${p.color}18`, borderRadius: 16,
                fontSize: 26, display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: 24, border: `1px solid ${p.color}33`,
              }}>{p.icon}</div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: p.color, marginBottom: 10 }}>{p.label}</div>
              <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: "-0.5px", marginBottom: 14 }}>{p.title}</div>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", lineHeight: 1.7, margin: 0 }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── PAST EVENTS PREVIEW ── */}
      <section id="events" style={{
        padding: "100px 52px",
        background: "linear-gradient(180deg, #09090b 0%, rgba(124,58,237,0.04) 40%, rgba(249,115,22,0.03) 80%, #09090b 100%)",
      }}>
        <div style={{ maxWidth: 1140, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 56 }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", color: ORANGE, marginBottom: 14 }}>Past Events</div>
              <h2 style={{ fontSize: 44, fontWeight: 900, letterSpacing: "-1.5px", lineHeight: 1.1 }}>
                Pitch nights. Hackathons.<br />Speaker sessions. And more.
              </h2>
            </div>
            <button onClick={() => navigate("/past-events")} style={{
              background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.3)",
              borderRadius: 12, padding: "12px 26px",
              color: "#fb923c", fontSize: 14, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap",
            }}>View Full Archive →</button>
          </div>

          {/* Featured event */}
          {(() => {
            const feat = events[0];
            return (
              <div style={{
                display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 0,
                background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 24, overflow: "hidden", marginBottom: 24,
              }}>
                <div style={{
                  height: 340, background: `url(${feat.image}) center/cover`, position: "relative",
                }}>
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, transparent, rgba(9,9,11,0.5))" }} />
                  <div style={{
                    position: "absolute", top: 18, left: 18,
                    background: catStyle[feat.category]?.bg || PURPLE,
                    color: catStyle[feat.category]?.text || "#fff",
                    borderRadius: 7, padding: "5px 12px", fontSize: 11, fontWeight: 800, letterSpacing: 0.5,
                  }}>{feat.category}</div>
                  <div style={{
                    position: "absolute", top: 18, right: 18,
                    background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)",
                    borderRadius: 7, padding: "5px 12px", fontSize: 11, color: "rgba(255,255,255,0.8)",
                  }}>⭐ Featured</div>
                </div>
                <div style={{ padding: "40px 44px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", marginBottom: 12 }}>
                    {feat.date} · {feat.location}
                  </div>
                  <h3 style={{ fontSize: 26, fontWeight: 800, letterSpacing: "-0.5px", lineHeight: 1.2, marginBottom: 16 }}>{feat.title}</h3>
                  <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.7, marginBottom: 28 }}>{feat.description}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                    <div style={{ fontSize: 13, color: "rgba(255,255,255,0.35)" }}>👥 {feat.attendees} attended</div>
                    <button onClick={() => navigate("/past-events")} style={{
                      background: "none", border: "none", color: "#a78bfa", fontSize: 13, fontWeight: 700, cursor: "pointer", padding: 0,
                    }}>See all events →</button>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Grid of 3 more */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, marginBottom: 20 }}>
            {events.slice(1, 4).map(e => (
              <div key={e.id} style={{
                background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 20, overflow: "hidden", cursor: "pointer",
                transition: "border-color 0.2s, transform 0.2s",
              }}
                onMouseEnter={el => { el.currentTarget.style.borderColor = `${PURPLE}55`; el.currentTarget.style.transform = "translateY(-3px)"; }}
                onMouseLeave={el => { el.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; el.currentTarget.style.transform = "translateY(0)"; }}
              >
                <div style={{ height: 150, background: `url(${e.image}) center/cover`, position: "relative" }}>
                  <div style={{
                    position: "absolute", top: 10, left: 10,
                    background: catStyle[e.category]?.bg || PURPLE,
                    color: catStyle[e.category]?.text || "#fff",
                    borderRadius: 5, padding: "4px 9px", fontSize: 10, fontWeight: 800,
                  }}>{e.category}</div>
                </div>
                <div style={{ padding: "16px 18px 20px" }}>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginBottom: 6 }}>{e.date}</div>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 8, lineHeight: 1.3 }}>{e.title}</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>👥 {e.attendees} attended</div>
                </div>
              </div>
            ))}
          </div>

          {/* See more banner */}
          <button onClick={() => navigate("/past-events")} style={{
            width: "100%", background: "rgba(249,115,22,0.07)", border: "1px solid rgba(249,115,22,0.2)",
            borderRadius: 16, padding: "22px 36px", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "space-between",
          }}>
            <div style={{ textAlign: "left" }}>
              <div style={{ fontWeight: 700, fontSize: 17, color: "#fff", marginBottom: 4 }}>See all {events.length} events in our archive</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }}>Pitch nights, workshops, hackathons, speaker sessions and more.</div>
            </div>
            <div style={{ fontSize: 22, color: "#fb923c" }}>→</div>
          </button>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ padding: "100px 52px" }}>
        <div style={{ maxWidth: 1140, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", color: PURPLE, marginBottom: 14 }}>Member Stories</div>
            <h2 style={{ fontSize: 40, fontWeight: 900, letterSpacing: "-1px" }}>Built here. Launched from here.</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>
            {testimonials.map(t => (
              <div key={t.name} style={{
                background: "rgba(255,255,255,0.025)", border: `1px solid ${t.color}25`,
                borderRadius: 20, padding: "32px 28px",
              }}>
                <div style={{ fontSize: 32, color: t.color, lineHeight: 1, marginBottom: 18, opacity: 0.6 }}>"</div>
                <p style={{ fontSize: 15, lineHeight: 1.75, color: "rgba(255,255,255,0.75)", marginBottom: 24, fontStyle: "italic" }}>
                  {t.quote}
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: "50%",
                    background: `${t.color}25`, border: `1.5px solid ${t.color}55`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 13, fontWeight: 800, color: t.color,
                  }}>{t.name.split(" ").map(w => w[0]).join("")}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{t.name}</div>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginTop: 2 }}>{t.tag}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section id="team" style={{ padding: "100px 52px", background: "rgba(255,255,255,0.01)" }}>
        <div style={{ maxWidth: 1140, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", color: PURPLE, marginBottom: 14 }}>Leadership</div>
            <h2 style={{ fontSize: 40, fontWeight: 900, letterSpacing: "-1px" }}>Run by founders, for founders.</h2>
            <p style={{ fontSize: 15, color: "rgba(255,255,255,0.4)", marginTop: 14 }}>Every exec member is an active builder — not just an organiser.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 22 }}>
            {team.map(m => (
              <div key={m.name} style={{
                background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 20, padding: "30px 26px", display: "flex", gap: 18, alignItems: "flex-start",
                transition: "border-color 0.2s",
              }}
                onMouseEnter={el => el.currentTarget.style.borderColor = `${m.color}44`}
                onMouseLeave={el => el.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"}
              >
                <div style={{
                  width: 52, height: 52, borderRadius: 14, flexShrink: 0,
                  background: `${m.color}22`, border: `1.5px solid ${m.color}55`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 16, fontWeight: 800, color: m.color, letterSpacing: -0.5,
                }}>{m.initials}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 2 }}>{m.name}</div>
                  <div style={{ fontSize: 12, color: m.color, fontWeight: 700, marginBottom: 10, letterSpacing: 0.2 }}>{m.role}</div>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", lineHeight: 1.6, margin: 0 }}>{m.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── JOIN / APPLY ── */}
      <section id="join" style={{ padding: "100px 52px" }}>
        <div style={{
          maxWidth: 860, margin: "0 auto", textAlign: "center",
          background: `linear-gradient(135deg, ${PURPLE}18, rgba(249,115,22,0.1))`,
          border: `1px solid ${PURPLE}33`, borderRadius: 32, padding: "80px 60px",
          position: "relative", overflow: "hidden",
        }}>
          <div style={{ position: "absolute", top: -60, right: -60, width: 280, height: 280, background: `radial-gradient(circle, ${ORANGE}22 0%, transparent 70%)`, pointerEvents: "none" }} />
          <div style={{ position: "absolute", bottom: -60, left: -60, width: 280, height: 280, background: `radial-gradient(circle, ${PURPLE}22 0%, transparent 70%)`, pointerEvents: "none" }} />

          <div style={{
            display: "inline-block", background: `${ORANGE}22`, border: `1px solid ${ORANGE}44`,
            borderRadius: 8, padding: "6px 14px", fontSize: 12, color: "#fb923c",
            fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: 28,
          }}>Spring 2025 Applications Open</div>

          <h2 style={{ fontSize: 46, fontWeight: 900, letterSpacing: "-1.5px", lineHeight: 1.1, marginBottom: 20 }}>
            Ready to build<br />something real?
          </h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", lineHeight: 1.7, marginBottom: 44, maxWidth: 480, margin: "0 auto 44px" }}>
            We accept ambitious students at any stage — whether you have a half-baked idea, a side project, or just the drive to figure it out.
          </p>

          <div style={{ display: "flex", gap: 12, justifyContent: "center", marginBottom: 24 }}>
            <input placeholder="Your university email" style={{
              background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 10, padding: "14px 20px", fontSize: 15, color: "#fff",
              outline: "none", width: 280,
            }} />
            <button style={{
              background: `linear-gradient(135deg, ${PURPLE}, ${ORANGE})`,
              border: "none", borderRadius: 10, padding: "14px 28px",
              color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer",
              boxShadow: `0 6px 30px ${PURPLE}44`, whiteSpace: "nowrap",
            }}>Apply Now →</button>
          </div>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.25)" }}>No prior experience required · Rolling admissions · 3 cohorts per year</p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{
        borderTop: "1px solid rgba(255,255,255,0.06)", padding: "36px 52px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 28, height: 28, background: `linear-gradient(135deg, ${PURPLE}, ${ORANGE})`,
            borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: 900, fontSize: 13, color: "#fff",
          }}>N</div>
          <span style={{ fontWeight: 800, fontSize: 15, color: "#fff" }}>Nexcell</span>
          <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 13 }}>Entrepreneurship Club</span>
        </div>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.2)" }}>© 2025 Nexcell. All rights reserved.</div>
        <div style={{ display: "flex", gap: 24 }}>
          {["Instagram", "LinkedIn", "Twitter"].map(s => (
            <a key={s} href="#" style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", textDecoration: "none" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.35)")}
            >{s}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}

function PastEventsPage() {
  const navigate = useNavigate();

  return (
    <div style={{ background: "#09090b", color: "#fff", fontFamily: "system-ui,-apple-system,sans-serif" }}>
      <Nav />

      <div style={{ padding: "72px 52px 56px", maxWidth: 1140, margin: "0 auto" }}>
        <button onClick={() => navigate("/")} style={{
          background: "none", border: "none", color: "rgba(255,255,255,0.4)",
          fontSize: 14, cursor: "pointer", padding: 0, marginBottom: 36,
          display: "flex", alignItems: "center", gap: 6,
        }}>← Back to Home</button>

        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", color: ORANGE, marginBottom: 14 }}>Full Archive</div>
        <h1 style={{ fontSize: 54, fontWeight: 900, letterSpacing: "-2px", lineHeight: 1.05, marginBottom: 16 }}>Past Events</h1>
        <p style={{ fontSize: 16, color: "rgba(255,255,255,0.4)", lineHeight: 1.6, maxWidth: 500 }}>
          Every pitch night, hackathon, workshop, and speaker session — all in one place.
          This is the Nexcell story so far.
        </p>
      </div>

      {/* Category legend */}
      <div style={{ padding: "0 52px 48px", maxWidth: 1140, margin: "0 auto" }}>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {Object.entries(catStyle).map(([cat, s]) => (
            <div key={cat} style={{
              background: `${s.bg}22`, border: `1px solid ${s.bg}44`,
              borderRadius: 7, padding: "5px 14px", fontSize: 12,
              color: s.bg === "#fbbf24" ? "#fbbf24" : s.bg, fontWeight: 700,
            }}>{cat}</div>
          ))}
        </div>
      </div>

      <div style={{ padding: "0 52px 100px", maxWidth: 1140, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 26 }}>
          {events.map(e => (
            <div key={e.id} style={{
              background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 22, overflow: "hidden", cursor: "pointer",
              transition: "transform 0.2s, border-color 0.2s, box-shadow 0.2s",
            }}
              onMouseEnter={el => {
                el.currentTarget.style.transform = "translateY(-5px)";
                el.currentTarget.style.borderColor = `${PURPLE}44`;
                el.currentTarget.style.boxShadow = `0 20px 60px ${PURPLE}18`;
              }}
              onMouseLeave={el => {
                el.currentTarget.style.transform = "translateY(0)";
                el.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
                el.currentTarget.style.boxShadow = "none";
              }}
            >
              <div style={{ height: 200, background: `url(${e.image}) center/cover`, position: "relative" }}>
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(9,9,11,0.7), transparent 60%)" }} />
                <div style={{
                  position: "absolute", top: 14, left: 14,
                  background: catStyle[e.category]?.bg || PURPLE,
                  color: catStyle[e.category]?.text || "#fff",
                  borderRadius: 6, padding: "5px 12px", fontSize: 11, fontWeight: 800,
                }}>{e.category}</div>
                <div style={{
                  position: "absolute", top: 14, right: 14,
                  background: "rgba(0,0,0,0.55)", backdropFilter: "blur(6px)",
                  borderRadius: 6, padding: "5px 10px", fontSize: 11, color: "rgba(255,255,255,0.8)",
                }}>👥 {e.attendees}</div>
              </div>
              <div style={{ padding: "22px 24px 28px" }}>
                <div style={{ display: "flex", gap: 16, fontSize: 12, color: "rgba(255,255,255,0.35)", marginBottom: 10 }}>
                  <span>📅 {e.date}</span>
                  <span>📍 {e.location}</span>
                </div>
                <div style={{ fontWeight: 800, fontSize: 17, lineHeight: 1.25, marginBottom: 12, letterSpacing: "-0.3px" }}>{e.title}</div>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", lineHeight: 1.65, margin: 0 }}>{e.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function LandingPage() {
  return (
    <MemoryRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/past-events" element={<PastEventsPage />} />
      </Routes>
    </MemoryRouter>
  );
}
