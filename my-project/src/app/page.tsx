export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-black text-white font-sans">
      {/* Navbar */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "18px 40px",
          background: "rgba(245,244,240,0.97)",
          color: "#111",
        }}
      >
        <span style={{ fontWeight: 700, fontSize: "15px", letterSpacing: "-0.02em", color: "#111" }}>
          Boo Bureau<sup style={{ fontSize: "9px", verticalAlign: "super" }}>®</sup>
        </span>
        <div style={{ display: "flex", gap: "40px", fontSize: "13px", color: "#111", alignItems: "center" }}>
          <a href="#" style={{ textDecoration: "none", color: "inherit" }}>Studio</a>
          <a href="#" style={{ textDecoration: "none", color: "inherit" }}>
            Projects <sup style={{ fontSize: "9px" }}>27</sup>
          </a>
          <a href="#" style={{ textDecoration: "none", color: "inherit" }}>Blog</a>
          <a href="#" style={{ textDecoration: "none", color: "inherit" }}>Contact</a>
          <button style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex", flexDirection: "column", gap: "5px" }}>
            <span style={{ display: "block", width: "22px", height: "1.5px", background: "#111" }} />
            <span style={{ display: "block", width: "22px", height: "1.5px", background: "#111" }} />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* Background image */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "url('/bg.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.45)",
            zIndex: 0,
          }}
        />

        {/* Big brand name */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            paddingTop: "60px",
            flex: 1,
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* "Boo" main word row */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              paddingLeft: "0px",
              lineHeight: 1,
            }}
          >
            <span
              style={{
                fontFamily: "'Arial Black', 'Helvetica Neue', Arial, sans-serif",
                fontWeight: 900,
                fontSize: "clamp(120px, 18vw, 260px)",
                color: "#fff",
                letterSpacing: "-0.04em",
                lineHeight: 0.9,
                display: "block",
                userSelect: "none",
              }}
            >
              Boo
            </span>
            {/* Registered circle */}
            <span
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "clamp(80px, 11vw, 160px)",
                height: "clamp(80px, 11vw, 160px)",
                border: "4px solid #fff",
                borderRadius: "50%",
                fontSize: "clamp(36px, 5vw, 72px)",
                fontWeight: 700,
                color: "#fff",
                marginLeft: "20px",
                marginTop: "clamp(20px, 3vw, 50px)",
                flexShrink: 0,
              }}
            >
              ®
            </span>

            {/* Services list — top right */}
            <div
              style={{
                marginLeft: "auto",
                paddingRight: "40px",
                paddingTop: "40px",
                fontSize: "13px",
                lineHeight: "2",
                color: "#fff",
                textAlign: "right",
              }}
            >
              <div>Branding and Identity</div>
              <div>Social Media Marketing</div>
              <div>Web Design and Development</div>
              <div>SEO Optimization</div>
            </div>
          </div>

          {/* "Bureau" second row */}
          <div style={{ paddingLeft: "0px", lineHeight: 1, marginTop: "-20px" }}>
            <span
              style={{
                fontFamily: "'Arial Black', 'Helvetica Neue', Arial, sans-serif",
                fontWeight: 900,
                fontSize: "clamp(90px, 14vw, 200px)",
                color: "#fff",
                letterSpacing: "-0.03em",
                lineHeight: 0.9,
                display: "block",
                userSelect: "none",
                marginLeft: "clamp(100px, 28vw, 480px)",
              }}
            >
              Bureau
            </span>
          </div>

          {/* Divider row with plus marks */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginTop: "auto",
              paddingTop: "60px",
              borderTop: "1px solid rgba(255,255,255,0.15)",
              position: "relative",
            }}
          >
            {/* Plus marks */}
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                style={{
                  position: "absolute",
                  left: `${i === 0 ? 0 : i === 1 ? 25 : i === 2 ? 50 : 75}%`,
                  top: "-10px",
                  fontSize: "18px",
                  color: "rgba(255,255,255,0.5)",
                  transform: "translateX(-50%)",
                }}
              >
                +
              </span>
            ))}
          </div>

          {/* Bottom bar */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              padding: "32px 40px 36px",
              gap: "40px",
            }}
          >
            {/* Left: tagline */}
            <p
              style={{
                fontSize: "13px",
                lineHeight: "1.6",
                color: "#fff",
                maxWidth: "340px",
                margin: 0,
              }}
            >
              <strong>No generic websites. No empty marketing promises.</strong> Just tools and strategies that
              help your business grow and your brand shine.
            </p>

            {/* Right: copyright + team card */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "16px" }}>
              <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.6)" }}>
                © 2025 Boo Bureau
              </span>

              {/* Team card */}
              <div
                style={{
                  background: "#fff",
                  borderRadius: "16px",
                  padding: "14px 18px",
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  minWidth: "260px",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
                }}
              >
                {/* Avatar placeholder */}
                <div
                  style={{
                    width: "64px",
                    height: "80px",
                    borderRadius: "10px",
                    background: "linear-gradient(135deg, #d4c5b0 0%, #b8a898 100%)",
                    flexShrink: 0,
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "center",
                  }}
                >
                  {/* Silhouette suggestion */}
                  <div
                    style={{
                      width: "40px",
                      height: "60px",
                      background: "rgba(180,160,140,0.5)",
                      borderRadius: "20px 20px 0 0",
                    }}
                  />
                </div>
                <div>
                  <div style={{ fontSize: "10px", color: "#888", marginBottom: "3px" }}>Team Lead</div>
                  <div style={{ fontSize: "10px", color: "#aaa", marginBottom: "6px" }}>at Boo Bureau</div>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: "17px",
                      color: "#111",
                      lineHeight: "1.2",
                      marginBottom: "10px",
                    }}
                  >
                    Lauren Thompson
                  </div>
                  <button
                    style={{
                      background: "#111",
                      color: "#fff",
                      border: "none",
                      borderRadius: "20px",
                      padding: "6px 14px",
                      fontSize: "11px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    Let&apos;s talk
                    <span style={{ fontSize: "14px" }}>→</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          background: "#f5f4f0",
          color: "#111",
          padding: "20px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: "12px",
        }}
      >
        <span>© 2025 Boo Bureau<sup style={{ fontSize: "8px" }}>®</sup></span>
        <a
          href="#"
          style={{
            color: "#111",
            textDecoration: "none",
            fontWeight: 600,
            fontSize: "11px",
            letterSpacing: "0.05em",
          }}
        >
          Boo Bureau<sup style={{ fontSize: "7px" }}>®</sup> Template
        </a>
      </footer>
    </div>
  );
}
