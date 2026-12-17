"use client";
import { useReveal } from "@/hooks/useReveal";
import { Code2, Layers, Zap, Users } from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: Code2,
    label: "Clean Architecture",
    desc: "Modular, reusable components built for scale",
  },
  {
    icon: Zap,
    label: "Performance First",
    desc: "SSR, ISR, lazy loading & bundle optimization",
  },
  {
    icon: Layers,
    label: "State Mastery",
    desc: "Redux Toolkit, Zustand & Context API",
  },
  {
    icon: Users,
    label: "Cross-functional",
    desc: "Agile teams, JIRA, production-ready delivery",
  },
];

export default function About() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="about"
      ref={ref}
      className={`section-reveal ${visible ? "visible" : ""}`}
      style={{ padding: "96px 24px", maxWidth: 1200, margin: "0 auto" }}
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }} className="about-grid">
        {/* Left */}
        <div>
          <p className="section-label">About Me</p>
          <h2 className="section-title">Crafting interfaces that<br />perform and scale</h2>
          <div className="divider" />
          <p
            style={{
              marginTop: 28,
              color: "#94a3b8",
              lineHeight: 1.85,
              fontSize: 15.5,
            }}
          >
            I&apos;m a Frontend Developer with over 6 years of experience designing,
            developing, and optimizing scalable web applications. I specialize in
            building enterprise-grade products and e-commerce platforms using React.js,
            Next.js, and TypeScript.
          </p>
          <p
            style={{
              marginTop: 16,
              color: "#94a3b8",
              lineHeight: 1.85,
              fontSize: 15.5,
            }}
          >
            My focus is on frontend architecture, performance optimization, and
            delivering user experiences that are both intuitive and production-ready.
            I thrive in Agile teams and take ownership from spec to deployment.
          </p>
          <div style={{ marginTop: 28, display: "flex", gap: 32, flexWrap: "wrap" }}>
            {[
              { value: "6+", label: "Years of Experience" },
              { value: "2", label: "Companies" },
              { value: "2", label: "Major Projects" },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  style={{
                    fontSize: 32,
                    fontWeight: 800,
                    color: "#f59e0b",
                    letterSpacing: "-1px",
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </div>
                <div style={{ fontSize: 13, color: "#64748b", marginTop: 4 }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — highlight cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
          }}
        >
          {HIGHLIGHTS.map(({ icon: Icon, label, desc }) => (
            <div
              key={label}
              className="card"
              style={{ padding: "24px 20px", display: "flex", flexDirection: "column", gap: 12 }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: "rgba(245,158,11,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Icon size={20} color="#f59e0b" />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, color: "#e2e8f0" }}>{label}</div>
                <div style={{ fontSize: 13, color: "#64748b", marginTop: 4, lineHeight: 1.5 }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
