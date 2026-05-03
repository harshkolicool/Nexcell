import { MemoryRouter, Routes, Route, Link, useNavigate } from "react-router-dom";

const events = [
  {
    id: 1,
    title: "Startup Sprint 2024",
    date: "November 15, 2024",
    location: "Innovation Hub, Block A",
    description: "A 48-hour sprint where teams built and pitched MVPs to a panel of industry investors and mentors.",
    category: "Hackathon",
    attendees: 120,
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
  },
  {
    id: 2,
    title: "VC Fireside Chat",
    date: "September 22, 2024",
    location: "Auditorium B",
    description: "An intimate conversation with two leading venture capitalists sharing insights on what they look for in early-stage startups.",
    category: "Talk",
    attendees: 85,
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80",
  },
  {
    id: 3,
    title: "Product Design Workshop",
    date: "August 10, 2024",
    location: "Design Lab",
    description: "Hands-on session with senior product designers from top tech companies covering user research, prototyping, and testing.",
    category: "Workshop",
    attendees: 60,
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80",
  },
  {
    id: 4,
    title: "Founder Networking Night",
    date: "July 5, 2024",
    location: "Rooftop Lounge",
    description: "A curated networking evening connecting student entrepreneurs with alumni founders and local startup community leaders.",
    category: "Networking",
    attendees: 200,
    image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=800&q=80",
  },
  {
    id: 5,
    title: "Lean Startup Bootcamp",
    date: "May 18, 2024",
    location: "Conference Room 3",
    description: "A full-day bootcamp covering the lean startup methodology, customer discovery, and go-to-market strategy.",
    category: "Bootcamp",
    attendees: 45,
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
  },
  {
    id: 6,
    title: "Pitch Perfect: Demo Day",
    date: "March 30, 2024",
    location: "Main Auditorium",
    description: "End-of-semester showcase where teams presented their ventures to judges, alumni, and the broader university community.",
    category: "Demo Day",
    attendees: 350,
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80",
  },
];

const team = [
  {
    name: "Arjun Mehta",
    role: "President",
    major: "Computer Science & Business",
    bio: "Serial ideator building his third venture. Passionate about fintech and emerging markets.",
    avatar: "AM",
    color: "#6366f1",
  },
  {
    name: "Sofia Navarro",
    role: "Vice President",
    major: "Industrial Design",
    bio: "Designer turned founder. Believes great products begin with relentless empathy for the user.",
    avatar: "SN",
    color: "#8b5cf6",
  },
  {
    name: "James Liu",
    role: "Head of Events",
    major: "Economics",
    bio: "Community builder at heart. Has organized 20+ events bringing founders and students together.",
    avatar: "JL",
    color: "#06b6d4",
  },
  {
    name: "Priya Sharma",
    role: "Head of Marketing",
    major: "Marketing & Comms",
    bio: "Storyteller and brand strategist who believes every startup needs a compelling narrative.",
    avatar: "PS",
    color: "#10b981",
  },
  {
    name: "Omar Hassan",
    role: "Head of Partnerships",
    major: "Business Administration",
    bio: "Connector who thrives on building bridges between academia and the startup ecosystem.",
    avatar: "OH",
    color: "#f59e0b",
  },
  {
    name: "Lily Chen",
    role: "Treasurer",
    major: "Finance",
    bio: "Numbers person with a creative streak — ensuring Nexcell's initiatives run sustainably.",
    avatar: "LC",
    color: "#ef4444",
  },
];

const categoryColors: Record<string, string> = {
  Hackathon: "#6366f1",
  Talk: "#8b5cf6",
  Workshop: "#06b6d4",
  Networking: "#10b981",
  Bootcamp: "#f59e0b",
  "Demo Day": "#ef4444",
};

function NavBar({ onNavigate }: { onNavigate?: (to: string) => void }) {
  const navigate = useNavigate();
  const scrollTo = (id: string) => {
    if (onNavigate) onNavigate("/");
    setTimeout(() => {
      const el = document.getElementById(id);
      el?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: "rgba(10,10,20,0.85)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(99,102,241,0.15)",
        padding: "0 48px",
        height: 64,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <button
        onClick={() => navigate("/")}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            borderRadius: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 800,
            fontSize: 14,
            color: "#fff",
          }}
        >
          N
        </div>
        <span
          style={{
            fontWeight: 700,
            fontSize: 18,
            color: "#fff",
            letterSpacing: "-0.3px",
          }}
        >
          Nexcell
        </span>
      </button>

      <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
        {[
          { label: "About", id: "about" },
          { label: "Events", id: "events" },
          { label: "Team", id: "team" },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "rgba(255,255,255,0.7)",
              fontSize: 14,
              fontWeight: 500,
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#fff")}
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.color = "rgba(255,255,255,0.7)")
            }
          >
            {item.label}
          </button>
        ))}
        <button
          style={{
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            border: "none",
            borderRadius: 8,
            padding: "8px 20px",
            color: "#fff",
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Join Us
        </button>
      </div>
    </nav>
  );
}

function HomePage() {
  const navigate = useNavigate();

  return (
    <div style={{ background: "#080818", minHeight: "100vh", color: "#fff" }}>
      <NavBar />

      {/* Hero */}
      <section
        style={{
          minHeight: "90vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "80px 48px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background glow */}
        <div
          style={{
            position: "absolute",
            top: "20%",
            left: "50%",
            transform: "translateX(-50%)",
            width: 600,
            height: 600,
            background:
              "radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "rgba(99,102,241,0.12)",
            border: "1px solid rgba(99,102,241,0.3)",
            borderRadius: 100,
            padding: "6px 16px",
            fontSize: 13,
            color: "#a5b4fc",
            fontWeight: 500,
            marginBottom: 32,
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              background: "#6366f1",
              borderRadius: "50%",
              display: "inline-block",
            }}
          />
          Entrepreneurship Club · Est. 2019
        </div>

        <h1
          style={{
            fontSize: "clamp(40px, 7vw, 80px)",
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: "-2px",
            marginBottom: 24,
            maxWidth: 800,
          }}
        >
          Where{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #6366f1, #a78bfa, #38bdf8)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            bold ideas
          </span>
          <br />
          become real ventures.
        </h1>

        <p
          style={{
            fontSize: 18,
            color: "rgba(255,255,255,0.55)",
            lineHeight: 1.7,
            maxWidth: 560,
            marginBottom: 48,
          }}
        >
          Nexcell is the entrepreneurship club for builders, makers, and dreamers. We
          connect ambitious students with the resources, mentors, and community to turn
          ideas into impact.
        </p>

        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <button
            style={{
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              border: "none",
              borderRadius: 12,
              padding: "14px 32px",
              color: "#fff",
              fontSize: 16,
              fontWeight: 600,
              cursor: "pointer",
              boxShadow: "0 8px 32px rgba(99,102,241,0.35)",
            }}
          >
            Apply to Join
          </button>
          <button
            onClick={() => navigate("/past-events")}
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 12,
              padding: "14px 32px",
              color: "#fff",
              fontSize: 16,
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            Explore Events →
          </button>
        </div>

        {/* Stats row */}
        <div
          style={{
            display: "flex",
            gap: 64,
            marginTop: 80,
            padding: "32px 64px",
            background: "rgba(255,255,255,0.03)",
            borderRadius: 20,
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          {[
            { value: "200+", label: "Active Members" },
            { value: "50+", label: "Events Hosted" },
            { value: "30+", label: "Startups Launched" },
            { value: "5yrs", label: "Running Strong" },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: "center" }}>
              <div
                style={{
                  fontSize: 32,
                  fontWeight: 800,
                  background: "linear-gradient(135deg, #6366f1, #a78bfa)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  letterSpacing: "-1px",
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: "rgba(255,255,255,0.45)",
                  marginTop: 4,
                  fontWeight: 500,
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        style={{
          padding: "100px 48px",
          maxWidth: 1100,
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
            alignItems: "center",
          }}
        >
          <div>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: 3,
                textTransform: "uppercase",
                color: "#6366f1",
                marginBottom: 16,
              }}
            >
              About Us
            </div>
            <h2
              style={{
                fontSize: 42,
                fontWeight: 800,
                lineHeight: 1.15,
                letterSpacing: "-1px",
                marginBottom: 24,
              }}
            >
              Built by students,
              <br />
              for the next
              <br />
              generation of founders.
            </h2>
            <p
              style={{
                fontSize: 16,
                color: "rgba(255,255,255,0.55)",
                lineHeight: 1.8,
                marginBottom: 24,
              }}
            >
              Nexcell was founded in 2019 with a simple belief — every student has the
              potential to build something that matters. We created a space where
              curiosity meets action, and ideas find the support they need to grow.
            </p>
            <p
              style={{
                fontSize: 16,
                color: "rgba(255,255,255,0.55)",
                lineHeight: 1.8,
              }}
            >
              Through workshops, hackathons, speaker sessions, and a tight-knit
              community, we give our members the skills, network, and confidence to take
              the leap — whether that's founding a startup, joining one early, or simply
              thinking like an entrepreneur.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {[
              {
                icon: "🚀",
                title: "Launch Programs",
                desc: "Structured incubation tracks for teams ready to build their first product.",
              },
              {
                icon: "🧠",
                title: "Expert Mentorship",
                desc: "Direct access to founders, investors, and operators who've built at scale.",
              },
              {
                icon: "🤝",
                title: "Community First",
                desc: "A network of ambitious peers who push each other to think bigger.",
              },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 16,
                  padding: "24px 28px",
                  display: "flex",
                  gap: 20,
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    fontSize: 28,
                    width: 52,
                    height: 52,
                    background: "rgba(99,102,241,0.12)",
                    borderRadius: 12,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {item.icon}
                </div>
                <div>
                  <div
                    style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}
                  >
                    {item.title}
                  </div>
                  <div
                    style={{
                      fontSize: 14,
                      color: "rgba(255,255,255,0.5)",
                      lineHeight: 1.6,
                    }}
                  >
                    {item.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Events Preview */}
      <section
        id="events"
        style={{
          padding: "100px 48px",
          background:
            "linear-gradient(180deg, #080818 0%, rgba(99,102,241,0.04) 50%, #080818 100%)",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              marginBottom: 56,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: 3,
                  textTransform: "uppercase",
                  color: "#6366f1",
                  marginBottom: 12,
                }}
              >
                Past Events
              </div>
              <h2
                style={{
                  fontSize: 42,
                  fontWeight: 800,
                  letterSpacing: "-1px",
                  lineHeight: 1.2,
                }}
              >
                Moments that
                <br />
                sparked something.
              </h2>
            </div>
            <button
              onClick={() => navigate("/past-events")}
              style={{
                background: "rgba(99,102,241,0.12)",
                border: "1px solid rgba(99,102,241,0.3)",
                borderRadius: 12,
                padding: "12px 24px",
                color: "#a5b4fc",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              View All Events →
            </button>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 24,
            }}
          >
            {events.slice(0, 3).map((event) => (
              <div
                key={event.id}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 20,
                  overflow: "hidden",
                  cursor: "pointer",
                  transition: "transform 0.2s, border-color 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "rgba(99,102,241,0.4)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "rgba(255,255,255,0.08)";
                }}
              >
                <div
                  style={{
                    height: 180,
                    background: `url(${event.image}) center/cover`,
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: 12,
                      left: 12,
                      background: categoryColors[event.category] || "#6366f1",
                      borderRadius: 6,
                      padding: "4px 10px",
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: 0.5,
                      color: "#fff",
                    }}
                  >
                    {event.category}
                  </div>
                </div>
                <div style={{ padding: "20px 22px 24px" }}>
                  <div
                    style={{
                      fontSize: 12,
                      color: "rgba(255,255,255,0.4)",
                      marginBottom: 8,
                    }}
                  >
                    {event.date} · {event.location}
                  </div>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: 16,
                      marginBottom: 10,
                      lineHeight: 1.3,
                    }}
                  >
                    {event.title}
                  </div>
                  <p
                    style={{
                      fontSize: 13,
                      color: "rgba(255,255,255,0.45)",
                      lineHeight: 1.6,
                      margin: 0,
                    }}
                  >
                    {event.description.substring(0, 90)}...
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Banner */}
          <div
            onClick={() => navigate("/past-events")}
            style={{
              marginTop: 40,
              background:
                "linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.1))",
              border: "1px solid rgba(99,102,241,0.25)",
              borderRadius: 20,
              padding: "28px 36px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              cursor: "pointer",
            }}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 4 }}>
                Want to see everything?
              </div>
              <div
                style={{ fontSize: 14, color: "rgba(255,255,255,0.5)" }}
              >
                Browse all {events.length} past events, workshops, and more from our archive.
              </div>
            </div>
            <div
              style={{
                fontSize: 24,
                color: "#a5b4fc",
                fontWeight: 300,
              }}
            >
              →
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" style={{ padding: "100px 48px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: 3,
                textTransform: "uppercase",
                color: "#6366f1",
                marginBottom: 12,
              }}
            >
              Our Team
            </div>
            <h2
              style={{
                fontSize: 42,
                fontWeight: 800,
                letterSpacing: "-1px",
              }}
            >
              The people behind Nexcell.
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 24,
            }}
          >
            {team.map((member) => (
              <div
                key={member.name}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 20,
                  padding: "32px 28px",
                  textAlign: "center",
                  transition: "transform 0.2s, border-color 0.2s",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                  (e.currentTarget as HTMLElement).style.borderColor =
                    `${member.color}55`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "rgba(255,255,255,0.08)";
                }}
              >
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: "50%",
                    background: `linear-gradient(135deg, ${member.color}33, ${member.color}66)`,
                    border: `2px solid ${member.color}88`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 20,
                    fontWeight: 800,
                    color: member.color,
                    margin: "0 auto 20px",
                    letterSpacing: -0.5,
                  }}
                >
                  {member.avatar}
                </div>
                <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 4 }}>
                  {member.name}
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: member.color,
                    fontWeight: 600,
                    marginBottom: 6,
                  }}
                >
                  {member.role}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: "rgba(255,255,255,0.35)",
                    marginBottom: 14,
                    fontStyle: "italic",
                  }}
                >
                  {member.major}
                </div>
                <p
                  style={{
                    fontSize: 13,
                    color: "rgba(255,255,255,0.5)",
                    lineHeight: 1.65,
                    margin: 0,
                  }}
                >
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          borderTop: "1px solid rgba(255,255,255,0.07)",
          padding: "40px 48px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 28,
              height: 28,
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              borderRadius: 7,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              fontSize: 13,
              color: "#fff",
            }}
          >
            N
          </div>
          <span style={{ fontWeight: 700, fontSize: 15, color: "#fff" }}>
            Nexcell
          </span>
        </div>
        <div
          style={{
            fontSize: 13,
            color: "rgba(255,255,255,0.3)",
          }}
        >
          © 2025 Nexcell Entrepreneurship Club. All rights reserved.
        </div>
        <div style={{ display: "flex", gap: 24 }}>
          {["Instagram", "LinkedIn", "Twitter"].map((s) => (
            <a
              key={s}
              href="#"
              style={{
                fontSize: 13,
                color: "rgba(255,255,255,0.4)",
                textDecoration: "none",
              }}
            >
              {s}
            </a>
          ))}
        </div>
      </footer>
    </div>
  );
}

function PastEventsPage() {
  const navigate = useNavigate();

  return (
    <div style={{ background: "#080818", minHeight: "100vh", color: "#fff" }}>
      <NavBar onNavigate={(to) => navigate(to)} />

      {/* Header */}
      <div
        style={{
          padding: "80px 48px 64px",
          maxWidth: 1100,
          margin: "0 auto",
          position: "relative",
        }}
      >
        <button
          onClick={() => navigate("/")}
          style={{
            background: "none",
            border: "none",
            color: "rgba(255,255,255,0.5)",
            fontSize: 14,
            cursor: "pointer",
            padding: 0,
            marginBottom: 32,
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          ← Back to Home
        </button>

        <div
          style={{
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: "#6366f1",
            marginBottom: 12,
          }}
        >
          Archive
        </div>
        <h1
          style={{
            fontSize: 52,
            fontWeight: 800,
            letterSpacing: "-2px",
            lineHeight: 1.1,
            marginBottom: 16,
          }}
        >
          Past Events
        </h1>
        <p
          style={{
            fontSize: 17,
            color: "rgba(255,255,255,0.5)",
            lineHeight: 1.6,
            maxWidth: 540,
          }}
        >
          Every event is a chapter in our story. From scrappy hackathons to fireside
          chats with world-class founders — here's what we've built together.
        </p>
      </div>

      {/* Events Grid */}
      <div
        style={{
          padding: "0 48px 100px",
          maxWidth: 1100,
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 28,
          }}
        >
          {events.map((event) => (
            <div
              key={event.id}
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 20,
                overflow: "hidden",
                cursor: "pointer",
                transition: "transform 0.2s, border-color 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-6px)";
                (e.currentTarget as HTMLElement).style.borderColor =
                  "rgba(99,102,241,0.4)";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 20px 60px rgba(99,102,241,0.12)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLElement).style.borderColor =
                  "rgba(255,255,255,0.08)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              <div
                style={{
                  height: 200,
                  background: `url(${event.image}) center/cover`,
                  position: "relative",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(8,8,24,0.6), transparent)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: 12,
                    left: 12,
                    background: categoryColors[event.category] || "#6366f1",
                    borderRadius: 6,
                    padding: "5px 12px",
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: 0.5,
                    color: "#fff",
                  }}
                >
                  {event.category}
                </div>
                <div
                  style={{
                    position: "absolute",
                    top: 12,
                    right: 12,
                    background: "rgba(0,0,0,0.5)",
                    borderRadius: 6,
                    padding: "5px 10px",
                    fontSize: 11,
                    color: "rgba(255,255,255,0.8)",
                    backdropFilter: "blur(4px)",
                  }}
                >
                  {event.attendees} attended
                </div>
              </div>
              <div style={{ padding: "22px 24px 28px" }}>
                <div
                  style={{
                    fontSize: 12,
                    color: "rgba(255,255,255,0.4)",
                    marginBottom: 8,
                    display: "flex",
                    gap: 12,
                  }}
                >
                  <span>📅 {event.date}</span>
                  <span>📍 {event.location}</span>
                </div>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: 17,
                    marginBottom: 10,
                    lineHeight: 1.3,
                  }}
                >
                  {event.title}
                </div>
                <p
                  style={{
                    fontSize: 13,
                    color: "rgba(255,255,255,0.45)",
                    lineHeight: 1.65,
                    margin: 0,
                  }}
                >
                  {event.description}
                </p>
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
