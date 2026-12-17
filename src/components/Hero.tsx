"use client";
import Image from "next/image";
import { Mail, Phone, MessageCircle, Download, ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "120px 24px 80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background grid pattern */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(245,158,11,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(245,158,11,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          pointerEvents: "none",
        }}
      />
      {/* Radial gradient center glow */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 600,
          height: 600,
          background: "radial-gradient(circle, rgba(245,158,11,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: 1200,
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr 340px",
          gap: 64,
          alignItems: "center",
          position: "relative",
          zIndex: 1,
        }}
        className="hero-grid"
      >
        {/* Left content */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                display: "inline-block",
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#22c55e",
                boxShadow: "0 0 0 3px rgba(34,197,94,0.2)",
              }}
            />
            <span style={{ fontSize: 13, color: "#94a3b8", fontWeight: 500 }}>
              Available for opportunities
            </span>
          </div>

          <div>
            <p className="section-label" style={{ marginBottom: 12 }}>
              Frontend Engineer
            </p>
            <h1
              style={{
                fontSize: "clamp(40px, 6vw, 68px)",
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: "-1.5px",
                color: "#e2e8f0",
              }}
            >
              Hi, I&apos;m{" "}
              <span className="accent-text">Deepu Kumar</span>
            </h1>
          </div>

          <p
            style={{
              fontSize: "clamp(16px, 2vw, 18px)",
              color: "#94a3b8",
              lineHeight: 1.7,
              maxWidth: 540,
            }}
          >
            Frontend Developer with <strong style={{ color: "#e2e8f0" }}>6+ years</strong> of
            experience building scalable web applications using{" "}
            <strong style={{ color: "#e2e8f0" }}>React.js, Next.js</strong>, and{" "}
            <strong style={{ color: "#e2e8f0" }}>TypeScript</strong>. Focused on
            performance, clean architecture, and exceptional user experience.
          </p>

          {/* CTA buttons */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <a href="/resume.pdf" download className="btn-primary">
              <Download size={16} />
              Download Resume
            </a>
            <a href="#contact" className="btn-outline">
              Get in Touch
            </a>
          </div>

          {/* Quick contact */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 8 }}>
            <a
              href="https://wa.me/917973028886"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                padding: "8px 16px",
                background: "rgba(37,211,102,0.1)",
                border: "1px solid rgba(37,211,102,0.25)",
                borderRadius: 8,
                color: "#4ade80",
                fontSize: 13,
                fontWeight: 500,
                textDecoration: "none",
                transition: "all 0.2s ease",
              }}
            >
              <MessageCircle size={14} />
              WhatsApp
            </a>
            <a
              href="mailto:work.deepukumar@gmail.com"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                padding: "8px 16px",
                background: "rgba(245,158,11,0.08)",
                border: "1px solid rgba(245,158,11,0.2)",
                borderRadius: 8,
                color: "#f59e0b",
                fontSize: 13,
                fontWeight: 500,
                textDecoration: "none",
                transition: "all 0.2s ease",
              }}
            >
              <Mail size={14} />
              Email Me
            </a>
            <a
              href="tel:+917973028886"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                padding: "8px 16px",
                background: "rgba(99,102,241,0.1)",
                border: "1px solid rgba(99,102,241,0.25)",
                borderRadius: 8,
                color: "#818cf8",
                fontSize: 13,
                fontWeight: 500,
                textDecoration: "none",
                transition: "all 0.2s ease",
              }}
            >
              <Phone size={14} />
              Call Me
            </a>
          </div>
        </div>

        {/* Right — Profile image */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              position: "relative",
              width: 300,
              height: 300,
            }}
          >
            {/* Outer decorative ring */}
            <div
              style={{
                position: "absolute",
                inset: -16,
                borderRadius: "50%",
                border: "2px dashed rgba(245,158,11,0.25)",
                animation: "spin 20s linear infinite",
              }}
            />
            {/* Accent ring */}
            <div
              style={{
                position: "absolute",
                inset: -6,
                borderRadius: "50%",
                border: "2px solid rgba(245,158,11,0.5)",
                boxShadow: "0 0 24px rgba(245,158,11,0.15)",
              }}
            />
            <div
              style={{
                width: 300,
                height: 300,
                borderRadius: "50%",
                overflow: "hidden",
                position: "relative",
              }}
            >
              <Image
                src="/profile.png"
                alt="Deepu Kumar"
                fill
                sizes="300px"
                style={{ objectFit: "cover", objectPosition: "top" }}
                priority
              />
            </div>
            {/* Experience badge */}
            <div
              style={{
                position: "absolute",
                bottom: 10,
                right: -20,
                background: "#f59e0b",
                borderRadius: 10,
                padding: "10px 16px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                lineHeight: 1.2,
                boxShadow: "0 8px 24px rgba(245,158,11,0.4)",
              }}
            >
              <span style={{ fontSize: 22, fontWeight: 800, color: "#0d1117" }}>6+</span>
              <span style={{ fontSize: 11, fontWeight: 600, color: "#0d1117", whiteSpace: "nowrap" }}>
                Years Exp.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        style={{
          position: "absolute",
          bottom: 32,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          color: "#475569",
          textDecoration: "none",
          fontSize: 12,
          transition: "color 0.2s ease",
          animation: "bounce 2s ease-in-out infinite",
        }}
      >
        <ArrowDown size={18} />
      </a>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50%       { transform: translateX(-50%) translateY(6px); }
        }
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
            gap: 40px !important;
          }
          .hero-grid > div:last-child {
            order: -1;
          }
        }
      `}</style>
    </section>
  );
}
