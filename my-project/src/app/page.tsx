"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

// --- Navbar ---
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: scrolled ? "rgba(245,245,245,0.95)" : "rgba(245,245,245,0.88)",
        backdropFilter: "blur(12px)",
        borderBottom: scrolled ? "1px solid rgba(0,0,0,0.06)" : "none",
        transition: "all 0.3s ease",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <a href="#" style={{ textDecoration: "none" }}>
            <span style={{ fontSize: 18, fontWeight: 600, letterSpacing: "-0.04em", color: "#0a0a0a" }}>
              boo bureau<sup style={{ fontSize: 10, verticalAlign: "super" }}>®</sup>
            </span>
          </a>

          <nav style={{ display: "flex", alignItems: "center", gap: 4 }} className="mobile-hidden">
            <a href="#projects" className="nav-link">Projects <span style={{ fontSize: 11, opacity: 0.5 }}>27</span></a>
            <a href="#blog" className="nav-link">Blog</a>
            <a href="#contact" className="nav-link">Contact</a>
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }} className="mobile-hidden">
            <a href="tel:+13125552468" className="nav-link" style={{ fontSize: 13 }}>(312) 555-2468</a>
            <a href="#contact" className="btn-outline" style={{ padding: "10px 20px", fontSize: 13 }}>
              Let&apos;s talk
            </a>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: "none", border: "none", cursor: "pointer", padding: 8 }}
            className="desktop-hidden"
          >
            <div style={{ width: 22, height: 2, background: "#0a0a0a", marginBottom: 5, transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none" }} />
            <div style={{ width: 22, height: 2, background: "#0a0a0a", marginBottom: 5, opacity: menuOpen ? 0 : 1, transition: "all 0.3s" }} />
            <div style={{ width: 22, height: 2, background: "#0a0a0a", transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none" }} />
          </button>
        </div>

        {menuOpen && (
          <div style={{ flexDirection: "column", paddingBottom: 20, gap: 4, borderTop: "1px solid rgba(0,0,0,0.08)" }} className="desktop-hidden">
            <a href="#projects" className="nav-link" style={{ display: "block", padding: "12px 8px" }} onClick={() => setMenuOpen(false)}>Projects</a>
            <a href="#blog" className="nav-link" style={{ display: "block", padding: "12px 8px" }} onClick={() => setMenuOpen(false)}>Blog</a>
            <a href="#contact" className="nav-link" style={{ display: "block", padding: "12px 8px" }} onClick={() => setMenuOpen(false)}>Contact</a>
            <a href="#contact" className="btn-outline" style={{ marginTop: 8, width: "fit-content", display: "inline-flex" }} onClick={() => setMenuOpen(false)}>Let&apos;s talk</a>
          </div>
        )}
      </div>
    </header>
  );
}

// --- Hero ---
function Hero() {
  return (
    <section style={{ minHeight: "100vh", background: "#0a0a0a", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 24px", paddingTop: 64, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <Image src="/9EtXT1aFvual1dmNauTJSO1YmE.jpg" alt="Hero background" fill style={{ objectFit: "cover", opacity: 0.15 }} priority />
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%", position: "relative", zIndex: 1, paddingBottom: 80 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 100, paddingTop: 48 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {["Branding and Identity", "Social Media Marketing", "Web Design and Development", "SEO Optimization"].map((s, i) => (
              <span key={i} className="section-label" style={{ color: "rgba(255,255,255,0.35)" }}>{s}</span>
            ))}
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", lineHeight: 1.8, fontWeight: 500 }}>
              <div>(312) 555-2468</div>
              <div>hello@boobureau.com</div>
            </div>
          </div>
        </div>

        <h1 style={{ fontSize: "clamp(52px, 10vw, 120px)", fontWeight: 600, letterSpacing: "-0.055em", lineHeight: 0.93, color: "#fff", margin: "0 0 52px" }}>
          boo bureau<sup style={{ fontSize: "0.33em", verticalAlign: "super", letterSpacing: 0 }}>®</sup>
        </h1>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 28 }}>
          <p style={{ fontSize: "clamp(15px, 2vw, 18px)", color: "rgba(255,255,255,0.6)", maxWidth: 440, lineHeight: 1.6, margin: 0, fontWeight: 500 }}>
            No generic websites. No empty marketing promises.<br />
            Just tools and strategies that help your business<br />
            grow and your brand shine.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
            <a href="#contact" className="btn-primary">Let&apos;s talk →</a>
            <a href="#projects" style={{ color: "rgba(255,255,255,0.45)", fontSize: 14, fontWeight: 500, textDecoration: "none", letterSpacing: "-0.02em" }}>View projects ↓</a>
          </div>
        </div>

        <div style={{ marginTop: 64, paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.07)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.28)" }}>© 2025 boo bureau<sup>®</sup> Studio</span>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", overflow: "hidden", border: "2px solid rgba(255,255,255,0.18)" }}>
              <Image src="/b9rHzpbKLXBm2bljru0AGCinwsg.jpg" alt="Lauren Thompson" width={36} height={36} style={{ objectFit: "cover" }} />
            </div>
            <span style={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }}>Team Lead — Lauren Thompson</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- Ticker ---
function Ticker() {
  const items = Array(4).fill([
    "Our clients (2016-25©)",
    "27 Projects completed",
    "©2025",
    "We've helped businesses across industries",
    "★ 4.9/5 Rating",
    "boo bureau®",
  ]).flat();

  return (
    <div style={{ background: "rgb(210, 255, 55)", overflow: "hidden", padding: "14px 0" }}>
      <div className="ticker-track">
        {items.map((item, i) => (
          <span key={i} style={{ fontSize: 13, fontWeight: 600, color: "#0a0a0a", paddingRight: 52, letterSpacing: "-0.02em", flexShrink: 0 }}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

// --- Projects ---
const PROJECTS = [
  { name: "Boltshift.", year: "2025", img: "/DsMKi7qE5JNWO5UQxmeqZGDSOI.jpg", tags: ["Branding", "Web Design"] },
  { name: "Ephemeral.", year: "2025", img: "/HlvuJF9yIQ3Q8fP86EjFIq5ExE.jpg", tags: ["SEO", "Marketing"] },
  { name: "Powersurge.", year: "2024", img: "/OvxlgM3dgsl1n9Hl1FAnutk3YQ.jpg", tags: ["Web Design", "Dev"] },
  { name: "Mastermail.", year: "2024", img: "/KL17tuoYHz5TzXCqskqaMY5Iw0.jpg", tags: ["Identity", "Branding"] },
  { name: "Warpspeed.", year: "2023", img: "/Lr6nDfwod2cfh3RCn5wxChQoOg.jpg", tags: ["Social Media"] },
  { name: "CloudWatch.", year: "2020", img: "/PTZo29JDyFUqhP5lmoOwf726M.jpg", tags: ["SEO", "Content"] },
];

function Projects() {
  return (
    <section id="projects" style={{ background: "#0a0a0a", padding: "100px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 60, flexWrap: "wrap", gap: 20 }}>
          <div>
            <span className="section-label" style={{ color: "rgba(255,255,255,0.38)", display: "block", marginBottom: 14 }}>(27) Projects. ©2025</span>
            <h2 style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 600, letterSpacing: "-0.05em", lineHeight: 1.05, color: "#fff", margin: 0 }}>
              We&apos;ve helped businesses<br />across industries achieve<br />their goals.
            </h2>
          </div>
          <a href="#" style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, fontWeight: 500, textDecoration: "none", letterSpacing: "-0.02em", whiteSpace: "nowrap" }}>
            See all projects →
          </a>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 16 }}>
          {PROJECTS.map((p, i) => (
            <div key={i} className="project-card" style={{ background: "#1a1a1a", cursor: "pointer" }}>
              <div style={{ aspectRatio: "16/10", overflow: "hidden", borderRadius: "16px 16px 0 0" }}>
                <Image src={p.img} alt={p.name} width={600} height={375} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div style={{ padding: "20px 24px 24px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <h3 style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.04em", color: "#fff", margin: 0 }}>{p.name}</h3>
                  <span style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", fontWeight: 500 }}>/ {p.year}</span>
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {p.tags.map((tag, j) => (
                    <span key={j} className="tag-badge">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- Why choose us ---
function WhyUs() {
  return (
    <section style={{ background: "#f5f5f5", padding: "100px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 64, flexWrap: "wrap", gap: 24 }}>
          <div>
            <span className="section-label" style={{ color: "rgba(0,0,0,0.38)", display: "block", marginBottom: 14 }}>Why choose us</span>
            <h2 style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 600, letterSpacing: "-0.05em", lineHeight: 1.05, color: "#0a0a0a", margin: 0 }}>
              Proven results for every project,<br />with a focus on design<br />and functionality.
            </h2>
          </div>
          <a href="#contact" className="btn-outline">Let&apos;s talk today →</a>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16, marginBottom: 16 }}>
          {[
            { num: "50+", label: "Successful projects completed", sub: "We've delivered 50+ projects that help companies generate real results.", index: "01" },
            { num: "98%", label: "Customer satisfaction rate", sub: "What we do is consistently rated highly by the clients we partner with.", index: "02" },
          ].map((s, i) => (
            <div key={i} style={{ background: "#fff", borderRadius: 16, padding: "36px 32px" }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: "rgba(0,0,0,0.3)", letterSpacing: "0.06em", marginBottom: 20 }}>{s.index}</div>
              <div className="stat-number" style={{ color: "#0a0a0a", marginBottom: 14 }}>{s.num}</div>
              <div style={{ fontSize: 16, fontWeight: 600, color: "#0a0a0a", marginBottom: 10, letterSpacing: "-0.03em" }}>{s.label}</div>
              <p style={{ fontSize: 14, color: "rgba(0,0,0,0.5)", lineHeight: 1.65, margin: 0 }}>{s.sub}</p>
            </div>
          ))}
        </div>

        <div style={{ background: "#fff", borderRadius: 16, padding: "36px 32px" }}>
          <p style={{ fontSize: "clamp(17px, 3vw, 26px)", fontWeight: 600, color: "#0a0a0a", letterSpacing: "-0.04em", lineHeight: 1.35, margin: "0 0 20px" }}>
            No fluff, just results. Thoughtful design and tools that make your work easier.
            We focus on smart design and useful features, project after project.
          </p>
          <a href="#services" style={{ color: "rgba(0,0,0,0.4)", fontSize: 14, fontWeight: 500, textDecoration: "none" }}>Our services →</a>
        </div>
      </div>
    </section>
  );
}

// --- Services ---
const SERVICES = [
  { num: "001", title: "Web design and development", desc: "Modern, responsive, and user-friendly websites designed to engage visitors and drive conversions.", categories: ["Packaging design", "Logo design", "Rebranding", "Typography", "Guidelines", "Visual identity"], count: "6+" },
  { num: "002", title: "Social media marketing", desc: "Strategic, data-driven social media campaigns designed to build brand awareness and connect with your target audience.", categories: ["Content strategy", "Community management", "Paid advertising", "Analytics & reporting", "Platform optimization"], count: "6+" },
  { num: "003", title: "SEO and content marketing", desc: "Comprehensive search optimization and engaging content that increases visibility and drives organic traffic.", categories: ["Keyword research", "On-page optimization", "Content creation", "Link building"], count: "4+" },
  { num: "004", title: "Branding and identity", desc: "Distinctive, memorable brand experiences that communicate your values and create emotional connections with customers.", categories: ["Brand strategy", "Logo design", "Brand voice", "Color systems", "Brand guidelines", "Identity applications"], count: "6+" },
];

function Services() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="services" style={{ background: "#0a0a0a", padding: "100px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ marginBottom: 56 }}>
          <span className="section-label" style={{ color: "rgba(255,255,255,0.38)", display: "block", marginBottom: 14 }}>Services. (4)</span>
          <h2 style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 600, letterSpacing: "-0.05em", lineHeight: 1.05, color: "#fff", margin: 0 }}>What we do</h2>
        </div>

        <div>
          {SERVICES.map((s, i) => (
            <div key={i} className="service-item" style={{ padding: "28px 0" }} onClick={() => setOpen(open === i ? null : i)}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                  <span style={{ fontSize: 12, color: "rgba(255,255,255,0.28)", fontWeight: 600, minWidth: 40 }}>({s.num})</span>
                  <h3 style={{ fontSize: "clamp(18px, 3vw, 28px)", fontWeight: 600, color: "#fff", letterSpacing: "-0.04em", margin: 0 }}>{s.title}</h3>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", fontWeight: 500 }}>{s.count}</span>
                  <span style={{ fontSize: 20, color: "rgba(255,255,255,0.4)", transition: "transform 0.3s", display: "inline-block", transform: open === i ? "rotate(45deg)" : "none" }}>+</span>
                </div>
              </div>
              {open === i && (
                <div style={{ marginTop: 24, marginLeft: 64, display: "flex", gap: 40, flexWrap: "wrap" }}>
                  <p style={{ fontSize: 15, color: "rgba(255,255,255,0.55)", lineHeight: 1.65, maxWidth: 380, margin: 0 }}>{s.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {s.categories.map((c, j) => (
                      <span key={j} style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", background: "rgba(255,255,255,0.07)", padding: "5px 12px", borderRadius: 50 }}>{c}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div style={{ marginTop: 52 }}>
          <a href="#contact" className="btn-primary">Get started →</a>
        </div>
      </div>
    </section>
  );
}

// --- About / Process ---
function About() {
  return (
    <section style={{ background: "#f5f5f5", padding: "100px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 64, alignItems: "start" }}>
          <div>
            <span className="section-label" style={{ color: "rgba(0,0,0,0.38)", display: "block", marginBottom: 14 }}>About us</span>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 600, letterSpacing: "-0.05em", lineHeight: 1.08, color: "#0a0a0a", margin: "0 0 28px" }}>
              boo bureau<sup style={{ fontSize: "0.38em" }}>®</sup><br />
              How we launch websites<br />and marketing campaigns.
            </h2>
            <p style={{ fontSize: 15, color: "rgba(0,0,0,0.55)", lineHeight: 1.65, margin: "0 0 32px" }}>
              See how our team combines creativity, technology, and strategy to build powerful digital solutions.
            </p>
            <a href="#" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 600, color: "#0a0a0a", textDecoration: "none", borderBottom: "1.5px solid #0a0a0a", paddingBottom: 3 }}>
              Watch showreel (2016-25©) ▶
            </a>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            {[
              "The team that communicates every step",
              "Customized solutions for your unique needs",
              "Transparent pricing with no hidden fees",
              "Proven track record with measurable results",
            ].map((title, i) => (
              <div key={i} style={{ borderBottom: i < 3 ? "1px solid rgba(0,0,0,0.09)" : "none", padding: "22px 0", display: "flex", alignItems: "center", gap: 24 }}>
                <span style={{ fontSize: 12, color: "rgba(0,0,0,0.28)", fontWeight: 600, minWidth: 24 }}>0{i + 1}</span>
                <span style={{ fontSize: 16, fontWeight: 600, color: "#0a0a0a", letterSpacing: "-0.03em" }}>{title}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 56, borderRadius: 20, overflow: "hidden", height: 380 }}>
          <Image src="/xcjrZRfVBa6b3ruwbNh8aIRdak.jpg" alt="Our team at work" width={1200} height={380} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      </div>
    </section>
  );
}

// --- Testimonials ---
const TESTIMONIALS = [
  { name: "James Carter", company: "Wilson & Co", text: "Incredible team! They delivered exactly what we needed, on time and beyond expectations.", img: "/7A0a2DwVW1CflEhx9hinSNdRmw.jpg" },
  { name: "Emily Davis", company: "StartUp Hub", text: "A smooth process from start to finish. Highly professional team!", img: "/6xxZ3D6rnu26P86nUVvj2eanCY.jpg" },
  { name: "Anna Martinez", company: "Marketing Director", text: "Our new branding is exactly what we envisioned—clean, modern, and unique. #1 in our industry.", img: "/fqOOPJWEd96G4368QW9n1dcVU.jpg" },
];

function Testimonials() {
  return (
    <section style={{ background: "#0a0a0a", padding: "100px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 56, flexWrap: "wrap", gap: 20 }}>
          <div>
            <span className="section-label" style={{ color: "rgba(255,255,255,0.38)", display: "block", marginBottom: 14 }}>Testimonials — Experiences. ©2025</span>
            <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
              <span style={{ fontSize: "clamp(44px, 7vw, 80px)", fontWeight: 600, letterSpacing: "-0.05em", color: "#fff" }}>4.9</span>
              <span style={{ fontSize: 22, color: "rgba(255,255,255,0.35)" }}>/5</span>
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.38)", marginBottom: 14, lineHeight: 1.6 }}>We&apos;ve delivered 56+ projects<br />that help companies generate real results.</div>
            <a href="#" className="btn-dark" style={{ fontSize: 13, padding: "10px 20px" }}>Leave a review</a>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="testimonial-card">
              <div style={{ display: "flex", gap: 2, marginBottom: 18 }}>
                {[1, 2, 3, 4, 5].map(s => <span key={s} className="star">★</span>)}
              </div>
              <p style={{ fontSize: 16, color: "rgba(255,255,255,0.82)", lineHeight: 1.65, margin: "0 0 24px", fontWeight: 500, letterSpacing: "-0.02em" }}>
                &ldquo;{t.text}&rdquo;
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", overflow: "hidden", flexShrink: 0 }}>
                  <Image src={t.img} alt={t.name} width={40} height={40} style={{ objectFit: "cover" }} />
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#fff", letterSpacing: "-0.03em" }}>{t.name}</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.38)" }}>{t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 48, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
          {[
            { num: "12m+", label: "Ad impressions managed" },
            { num: "56+", label: "Successful projects launched" },
            { num: "98%", label: "Client satisfaction rate" },
            { num: "320k+", label: "Monthly visitors via SEO" },
          ].map((s, i) => (
            <div key={i} style={{ background: "#1a1a1a", padding: "28px 24px", borderRadius: 14 }}>
              <div style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 600, color: "#fff", letterSpacing: "-0.05em", marginBottom: 8 }}>{s.num}</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", lineHeight: 1.45 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- Case Study ---
function CaseStudy() {
  return (
    <section style={{ background: "#0a0a0a", padding: "0 24px 100px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ background: "#151515", borderRadius: 24, overflow: "hidden", border: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
            <div style={{ padding: "56px 48px" }}>
              <span className="section-label" style={{ color: "rgba(255,255,255,0.3)", display: "block", marginBottom: 20 }}>Case study — UX/UI Redesign, Frontend Optimization</span>
              <h2 style={{ fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 600, letterSpacing: "-0.05em", lineHeight: 1.18, color: "#fff", margin: "0 0 28px" }}>
                From branding to web development<br />and marketing — we do it all.
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 32 }}>
                {["Performance Boost: Page speed +48%, Bounce rate -23%", "Conversion Rate Improvement: 4.2% → 5.9%"].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 14, color: "rgba(255,255,255,0.65)" }}>
                    <span style={{ color: "rgb(210, 255, 55)", flexShrink: 0 }}>↑</span> {item}
                  </div>
                ))}
              </div>
              <blockquote style={{ fontSize: 15, fontStyle: "italic", color: "rgba(255,255,255,0.55)", margin: "0 0 28px", lineHeight: 1.65, borderLeft: "2px solid rgba(255,255,255,0.12)", paddingLeft: 18 }}>
                &ldquo;Thanks to the redesign, we&apos;ve seen a steady 60% increase in leads.&rdquo;<br />
                <span style={{ fontSize: 13, fontStyle: "normal", color: "rgba(255,255,255,0.35)" }}>— Angela Smith</span>
              </blockquote>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ background: "rgb(210, 255, 55)", width: 52, height: 52, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: "#0a0a0a" }}>100</span>
                </div>
                <span style={{ fontSize: 13, color: "rgba(255,255,255,0.45)" }}>Pagespeed score</span>
              </div>
            </div>

            <div style={{ padding: "56px 48px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 28 }}>
              <div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", marginBottom: 20, fontWeight: 600, letterSpacing: "0.04em" }}>Quarterly visits</div>
                <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 140 }}>
                  {[
                    { label: "Dec", val: 36, change: "+1k" },
                    { label: "Jan", val: 52, change: "+1.3k" },
                    { label: "Feb", val: 44, change: "+1.1k" },
                    { label: "Mar", val: 68, change: "+1.5k" },
                    { label: "Apr", val: 82, change: "+2.3k" },
                    { label: "May", val: 100, change: "+5.9k" },
                  ].map((b, i) => (
                    <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, flex: 1 }}>
                      <span style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", fontWeight: 500 }}>{b.change}</span>
                      <div style={{ width: "100%", height: `${b.val}%`, background: i === 5 ? "rgb(210, 255, 55)" : "rgba(255,255,255,0.1)", borderRadius: "4px 4px 0 0" }} />
                      <span style={{ fontSize: 10, color: "rgba(255,255,255,0.3)" }}>{b.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ borderRadius: 14, overflow: "hidden", height: 220 }}>
                <Image src="/0KGHRsvK3go8kOWricmADe0VWs.jpg" alt="Case study preview" width={500} height={220} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- Pricing ---
function Pricing() {
  return (
    <section style={{ background: "#f5f5f5", padding: "100px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ marginBottom: 56 }}>
          <span className="section-label" style={{ color: "rgba(0,0,0,0.38)", display: "block", marginBottom: 14 }}>Simple pricing</span>
          <h2 style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 600, letterSpacing: "-0.05em", lineHeight: 1.05, color: "#0a0a0a", margin: 0 }}>Pricing.</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
          <div style={{ background: "#0a0a0a", borderRadius: 22, padding: "44px", color: "#fff" }}>
            <div style={{ marginBottom: 12, display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", textDecoration: "line-through" }}>+$1,490</span>
              <span style={{ fontSize: 12, fontWeight: 600, background: "rgb(210, 255, 55)", color: "#0a0a0a", padding: "3px 10px", borderRadius: 50 }}>Per project</span>
            </div>
            <div style={{ fontSize: "clamp(44px, 6vw, 64px)", fontWeight: 600, letterSpacing: "-0.06em", color: "#fff", lineHeight: 1, marginBottom: 6 }}>$2,490</div>
            <div style={{ fontSize: 14, color: "rgba(255,255,255,0.35)", marginBottom: 36 }}>/project</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 40 }}>
              {["Homepage + up to 4 inner pages", "Design and Development", "Mobile-Optimized Design", "Delivery time 3-4 weeks"].map((f, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "rgba(255,255,255,0.72)" }}>
                  <span style={{ color: "rgb(210, 255, 55)", fontSize: 14, flexShrink: 0 }}>✓</span> {f}
                </div>
              ))}
            </div>
            <a href="#contact" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>Get in touch →</a>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ background: "#fff", borderRadius: 22, padding: "36px", flex: 1 }}>
              <h3 style={{ fontSize: 18, fontWeight: 600, color: "#0a0a0a", letterSpacing: "-0.04em", margin: "0 0 14px" }}>Looking for more?</h3>
              <p style={{ fontSize: 14, color: "rgba(0,0,0,0.55)", lineHeight: 1.65, margin: "0 0 24px" }}>
                Add marketing, SEO, or content creation — flexible tools to strengthen your project. We&apos;ll shape a solution that fits your business, not ours.
              </p>
              <a href="#contact" className="btn-outline" style={{ fontSize: 13 }}>Custom quote →</a>
            </div>

            <div style={{ background: "#fff", borderRadius: 22, padding: "28px 32px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 52, height: 52, borderRadius: "50%", overflow: "hidden", flexShrink: 0 }}>
                  <Image src="/je5LkQxtlpMk3QwDVyGCYFiOugM.jpg" alt="George Stern" width={52} height={52} style={{ objectFit: "cover" }} />
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "#0a0a0a", letterSpacing: "-0.03em" }}>George Stern</div>
                  <div style={{ fontSize: 13, color: "rgba(0,0,0,0.4)" }}>Client Success Manager</div>
                  <div style={{ fontSize: 13, color: "rgba(0,0,0,0.4)" }}>boo bureau<sup>®</sup></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- Team ---
const TEAM = [
  { name: "Lauren Thompson", role: "Team Lead", img: "/b9rHzpbKLXBm2bljru0AGCinwsg.jpg", bio: "Blends aesthetics with functionality to create designs that not only look great but drive results." },
  { name: "Michael Wilson", role: "Full Stack Developer", img: "/2BxeG0o2qWf8AOHmXP5mvB7fXo.jpg", bio: "Transforms ideas into seamless, high-performing websites with clean code and attention to detail." },
  { name: "Sarah Johnson", role: "Creative Director", img: "/6girwIRKdg1doDEWAHr4oDIbroU.jpg", bio: "Crafts compelling narratives that connect with audiences and strengthen brand identity." },
  { name: "Christopher Miller", role: "UX/UI Designer", img: "/7HAgaIAjq6jlYJoi8ME87oXs6w.jpg", bio: "Keeps everything on track, ensuring smooth collaboration and timely delivery." },
];

function Team() {
  return (
    <section style={{ background: "#0a0a0a", padding: "100px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 56, flexWrap: "wrap", gap: 20 }}>
          <div>
            <span className="section-label" style={{ color: "rgba(255,255,255,0.38)", display: "block", marginBottom: 14 }}>boo bureau® team</span>
            <h2 style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 600, letterSpacing: "-0.05em", lineHeight: 1.05, color: "#fff", margin: 0 }}>
              The faces behind<br />the projects.
            </h2>
          </div>
          <a href="#contact" className="btn-dark">Apply now →</a>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
          {TEAM.map((member, i) => (
            <div key={i} className="team-card">
              <div style={{ aspectRatio: "3/4", overflow: "hidden" }}>
                <Image src={member.img} alt={member.name} width={300} height={400} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div style={{ padding: "20px 22px 26px" }}>
                <div style={{ fontSize: 16, fontWeight: 600, color: "#fff", letterSpacing: "-0.03em", marginBottom: 4 }}>{member.name}</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.38)", marginBottom: 12 }}>{member.role} at boo bureau®</div>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.6, margin: 0 }}>{member.bio}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 48, background: "#1a1a1a", borderRadius: 22, padding: "40px 48px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24 }}>
          <div>
            <div style={{ fontSize: "clamp(18px, 3vw, 26px)", fontWeight: 600, color: "#fff", letterSpacing: "-0.04em", marginBottom: 10 }}>Be part of our mission</div>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", margin: 0, lineHeight: 1.65, maxWidth: 420 }}>
              If you&apos;re ready to create and collaborate, we&apos;d love to hear from you.
            </p>
          </div>
          <a href="#contact" className="btn-primary">Apply now →</a>
        </div>
      </div>
    </section>
  );
}

// --- FAQ ---
const FAQ_ITEMS = [
  { q: "How long does it take to build a website?", a: "The timeline depends on complexity and requirements. On average, most projects take 3-4 weeks. We'll provide a detailed timeline during the initial consultation to ensure clear expectations." },
  { q: "Do you offer custom websites or use templates?", a: "We create fully custom websites tailored to your brand. No generic templates—just unique, high-performing designs." },
  { q: "What's included in your SEO services?", a: "We optimize your site structure, content, and speed, ensuring better search rankings and visibility through keyword research, on-page optimization, content creation, and link building." },
  { q: "How does the monthly subscription model work?", a: "You pay a fixed monthly fee, and we handle everything—design, updates, and ongoing support. No large upfront costs, just a seamless experience." },
  { q: "Can you redesign my existing website?", a: "Yes! We can refresh your current site while improving its design, functionality, and performance." },
  { q: "How do I get started?", a: "Just reach out! We'll discuss your needs, create a plan, and get to work on your website." },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section style={{ background: "#f5f5f5", padding: "100px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ marginBottom: 56 }}>
          <span className="section-label" style={{ color: "rgba(0,0,0,0.38)", display: "block", marginBottom: 14 }}>FAQ</span>
          <h2 style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 600, letterSpacing: "-0.05em", lineHeight: 1.05, color: "#0a0a0a", margin: 0 }}>
            Got questions?<br />We&apos;ve got answers.
          </h2>
          <p style={{ fontSize: 15, color: "rgba(0,0,0,0.5)", marginTop: 18, lineHeight: 1.65, margin: "16px 0 0" }}>
            Here&apos;s everything you need to know about working with us.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {FAQ_ITEMS.map((item, i) => (
            <div
              key={i}
              style={{ background: "#fff", borderRadius: 16, overflow: "hidden", cursor: "pointer" }}
              onClick={() => setOpen(open === i ? null : i)}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "24px 28px" }}>
                <span style={{ fontSize: "clamp(15px, 2vw, 17px)", fontWeight: 600, color: "#0a0a0a", letterSpacing: "-0.03em", paddingRight: 24 }}>{item.q}</span>
                <span style={{ fontSize: 22, color: "rgba(0,0,0,0.35)", flexShrink: 0, transition: "transform 0.3s", display: "inline-block", transform: open === i ? "rotate(45deg)" : "none" }}>+</span>
              </div>
              {open === i && (
                <div style={{ padding: "0 28px 26px" }}>
                  <p style={{ fontSize: 15, color: "rgba(0,0,0,0.55)", lineHeight: 1.7, margin: 0 }}>{item.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- Blog ---
const BLOG_POSTS = [
  { date: "February 2, 2025", title: "How a well-designed website can transform your business", desc: "Discover the latest design trends shaping the digital world and how they impact business.", img: "/cWKPopujkJqclchyOL1bYOiZDs.jpg" },
  { date: "January 26, 2025", title: "The Psychology of Color in Branding", desc: "Colors influence emotions and decisions. Here's how to use them strategically in branding.", img: "/PzUf5VcgXOfitprgtvScN6spik.jpg" },
];

function Blog() {
  return (
    <section id="blog" style={{ background: "#0a0a0a", padding: "100px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 56, flexWrap: "wrap", gap: 20 }}>
          <div>
            <span className="section-label" style={{ color: "rgba(255,255,255,0.38)", display: "block", marginBottom: 14 }}>Latest from boo bureau®</span>
            <h2 style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 600, letterSpacing: "-0.05em", lineHeight: 1.05, color: "#fff", margin: 0 }}>
              Newest trends and insights<br />from our team.
            </h2>
          </div>
          <a href="#" style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, fontWeight: 500, textDecoration: "none" }}>See all →</a>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 20 }}>
          {BLOG_POSTS.map((post, i) => (
            <div key={i} className="project-card" style={{ background: "#1a1a1a", cursor: "pointer" }}>
              <div style={{ height: 240, overflow: "hidden", borderRadius: "16px 16px 0 0" }}>
                <Image src={post.img} alt={post.title} width={600} height={240} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div style={{ padding: "24px 28px 32px" }}>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", marginBottom: 14, fontWeight: 500 }}>{post.date}</div>
                <h3 style={{ fontSize: "clamp(17px, 2.5vw, 22px)", fontWeight: 600, color: "#fff", letterSpacing: "-0.04em", lineHeight: 1.25, margin: "0 0 12px" }}>{post.title}</h3>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", lineHeight: 1.65, margin: 0 }}>{post.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- Contact ---
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" style={{ background: "#f5f5f5", padding: "100px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 72, alignItems: "start" }}>
          <div>
            <span className="section-label" style={{ color: "rgba(0,0,0,0.38)", display: "block", marginBottom: 14 }}>Let&apos;s talk</span>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 600, letterSpacing: "-0.05em", lineHeight: 1.08, color: "#0a0a0a", margin: "0 0 24px" }}>
              Have a project in mind?
            </h2>
            <p style={{ fontSize: 15, color: "rgba(0,0,0,0.55)", lineHeight: 1.65, margin: "0 0 32px" }}>
              Tell us about your project — whether it&apos;s a website, SEO, or marketing. Quick response. Clear next steps.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 40 }}>
              {["Quick response — we reply within 24 hours.", "Clear next steps after first consultation.", "Detailed plan and timeline provided upfront."].map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 14, color: "rgba(0,0,0,0.6)" }}>
                  <span style={{ color: "rgb(251, 152, 38)", fontSize: 14, flexShrink: 0 }}>✓</span> {item}
                </div>
              ))}
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 52, height: 52, borderRadius: "50%", overflow: "hidden", flexShrink: 0 }}>
                <Image src="/b9rHzpbKLXBm2bljru0AGCinwsg.jpg" alt="Lauren Thompson" width={52} height={52} style={{ objectFit: "cover" }} />
              </div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600, color: "#0a0a0a" }}>Lauren Thompson</div>
                <div style={{ fontSize: 13, color: "rgba(0,0,0,0.42)" }}>Team Lead at boo bureau®</div>
                <a href="mailto:hello@boobureau.com" style={{ fontSize: 13, color: "rgb(251, 152, 38)", fontWeight: 500, textDecoration: "none" }}>Ask directly →</a>
              </div>
            </div>
          </div>

          <div>
            {sent ? (
              <div style={{ background: "#fff", borderRadius: 22, padding: "56px 40px", textAlign: "center" }}>
                <div style={{ fontSize: 44, marginBottom: 20, color: "rgb(210, 255, 55)" }}>✓</div>
                <div style={{ fontSize: 22, fontWeight: 600, color: "#0a0a0a", letterSpacing: "-0.04em" }}>Message sent!</div>
                <p style={{ fontSize: 14, color: "rgba(0,0,0,0.45)", marginTop: 12 }}>We&apos;ll be in touch shortly.</p>
              </div>
            ) : (
              <form onSubmit={e => { e.preventDefault(); setSent(true); }} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {[
                  { label: "YOUR NAME*", key: "name", type: "text", ph: "Jane Smith" },
                  { label: "E-MAIL*", key: "email", type: "email", ph: "jane@company.com" },
                ].map((f) => (
                  <div key={f.key}>
                    <label style={{ fontSize: 11, fontWeight: 600, color: "rgba(0,0,0,0.4)", letterSpacing: "0.06em", display: "block", marginBottom: 7, textTransform: "uppercase" }}>{f.label}</label>
                    <input
                      type={f.type}
                      required
                      placeholder={f.ph}
                      value={form[f.key as keyof typeof form]}
                      onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                      style={{ width: "100%", background: "#fff", border: "1.5px solid rgba(0,0,0,0.1)", borderRadius: 12, padding: "15px 20px", fontSize: 15, fontFamily: "inherit", outline: "none", color: "#0a0a0a" }}
                    />
                  </div>
                ))}
                <div>
                  <label style={{ fontSize: 11, fontWeight: 600, color: "rgba(0,0,0,0.4)", letterSpacing: "0.06em", display: "block", marginBottom: 7, textTransform: "uppercase" }}>MESSAGE</label>
                  <textarea
                    placeholder="Tell us about your project..."
                    rows={5}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    style={{ width: "100%", background: "#fff", border: "1.5px solid rgba(0,0,0,0.1)", borderRadius: 12, padding: "15px 20px", fontSize: 15, fontFamily: "inherit", outline: "none", color: "#0a0a0a", resize: "vertical" }}
                  />
                </div>
                <button type="submit" className="btn-outline" style={{ width: "100%", justifyContent: "center", marginTop: 4 }}>
                  Send Message →
                </button>
                <p style={{ fontSize: 12, color: "rgba(0,0,0,0.3)", margin: 0, textAlign: "center" }}>
                  By submitting, you agree to our Terms and Privacy Policy.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// --- Newsletter ---
function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <section style={{ background: "#0a0a0a", padding: "72px 24px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 32 }}>
        <div>
          <h3 style={{ fontSize: "clamp(20px, 3vw, 30px)", fontWeight: 600, color: "#fff", letterSpacing: "-0.05em", margin: "0 0 10px" }}>Newsletter</h3>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.42)", margin: 0, lineHeight: 1.65 }}>
            Join our newsletter and stay updated on the latest trends in digital design.
          </p>
        </div>
        {subscribed ? (
          <div style={{ fontSize: 15, color: "rgb(210, 255, 55)", fontWeight: 600 }}>✓ You&apos;re subscribed!</div>
        ) : (
          <form onSubmit={e => { e.preventDefault(); setSubscribed(true); }} style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <input
              type="email"
              required
              placeholder="your@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="form-input"
              style={{ width: 280 }}
            />
            <button type="submit" className="btn-primary">Subscribe →</button>
          </form>
        )}
      </div>
    </section>
  );
}

// --- Footer ---
function Footer() {
  return (
    <footer style={{ background: "#0a0a0a", padding: "64px 24px 40px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 40, marginBottom: 60 }}>
          <div style={{ gridColumn: "span 2" }}>
            <div style={{ fontSize: 20, fontWeight: 600, color: "#fff", letterSpacing: "-0.04em", marginBottom: 18 }}>
              boo bureau<sup style={{ fontSize: 10 }}>®</sup>
            </div>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", lineHeight: 1.7, margin: "0 0 22px", maxWidth: 300 }}>
              Whether you&apos;re looking to build a stunning website, boost your brand, or drive measurable results, we&apos;re here to help.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <a href="tel:+13125552468" style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", textDecoration: "none" }}>(312) 555-2468</a>
              <a href="mailto:hello@boobureau.com" style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", textDecoration: "none" }}>hello@boobureau.com</a>
            </div>
          </div>

          <div>
            <div style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.28)", letterSpacing: "0.07em", marginBottom: 22, textTransform: "uppercase" }}>Navigate</div>
            {["Home", "Studio", "Projects", "Blog", "Contact"].map((link, i) => (
              <a key={i} href="#" style={{ display: "block", fontSize: 14, color: "rgba(255,255,255,0.5)", textDecoration: "none", marginBottom: 12, letterSpacing: "-0.02em" }}>{link}</a>
            ))}
          </div>

          <div>
            <div style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.28)", letterSpacing: "0.07em", marginBottom: 22, textTransform: "uppercase" }}>Services</div>
            {["Web Design", "Branding", "Social Media", "SEO"].map((s, i) => (
              <a key={i} href="#services" style={{ display: "block", fontSize: 14, color: "rgba(255,255,255,0.5)", textDecoration: "none", marginBottom: 12, letterSpacing: "-0.02em" }}>{s}</a>
            ))}
          </div>

          <div>
            <div style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.28)", letterSpacing: "0.07em", marginBottom: 22, textTransform: "uppercase" }}>Legal</div>
            {["Privacy Policy", "Terms of Service"].map((l, i) => (
              <a key={i} href="#" style={{ display: "block", fontSize: 14, color: "rgba(255,255,255,0.5)", textDecoration: "none", marginBottom: 12, letterSpacing: "-0.02em" }}>{l}</a>
            ))}
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 28, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <span style={{ fontSize: 13, color: "rgba(255,255,255,0.26)" }}>© 2025 boo bureau® Studio. All rights reserved.</span>
          <div style={{ display: "flex", gap: 24 }}>
            <a href="#" style={{ fontSize: 13, color: "rgba(255,255,255,0.26)", textDecoration: "none" }}>Privacy Policy</a>
            <a href="#" style={{ fontSize: 13, color: "rgba(255,255,255,0.26)", textDecoration: "none" }}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// --- Main Page ---
export default function Page() {
  const sectionsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.08 }
    );
    sectionsRef.current.forEach(el => { if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <Navbar />
      <Hero />
      <Ticker />
      <Projects />
      <WhyUs />
      <Services />
      <About />
      <Testimonials />
      <CaseStudy />
      <Pricing />
      <Team />
      <FAQ />
      <Blog />
      <Contact />
      <Newsletter />
      <Footer />
    </main>
  );
}
