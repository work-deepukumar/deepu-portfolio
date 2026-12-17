"use client";
import { useReveal } from "@/hooks/useReveal";
import { GraduationCap, Award } from "lucide-react";

export default function Education() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="education"
      ref={ref}
      className={`section-reveal ${visible ? "visible" : ""}`}
      style={{ padding: "96px 24px", maxWidth: 1200, margin: "0 auto" }}
    >
      <p className="section-label">Background</p>
      <h2 className="section-title">Education & Certifications</h2>
      <div className="divider" />

      <div
        style={{
          marginTop: 48,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 24,
        }}
        className="edu-grid"
      >
        {/* Education */}
        <div className="card" style={{ padding: "32px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 11,
                background: "rgba(245,158,11,0.12)",
                border: "1px solid rgba(245,158,11,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <GraduationCap size={20} color="#f59e0b" />
            </div>
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#f59e0b",
              }}
            >
              Education
            </span>
          </div>

          <div>
            <h3 style={{ fontSize: 17, fontWeight: 700, color: "#e2e8f0", lineHeight: 1.3 }}>
              Bachelor of Technology
            </h3>
            <p style={{ color: "#f59e0b", fontWeight: 600, fontSize: 14, marginTop: 4 }}>
              Mechanical Engineering
            </p>
            <p style={{ color: "#94a3b8", fontSize: 14, marginTop: 10, lineHeight: 1.5 }}>
              Srinivasa Institute of Technology
            </p>
            <p style={{ color: "#64748b", fontSize: 13, marginTop: 2 }}>
              Jawaharlal Nehru Technological University, Anantapur
            </p>
            <div
              style={{
                display: "inline-block",
                marginTop: 16,
                padding: "4px 12px",
                background: "#21262d",
                borderRadius: 6,
                fontSize: 13,
                color: "#94a3b8",
                fontWeight: 500,
              }}
            >
              Graduated 2019
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="card" style={{ padding: "32px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 11,
                background: "rgba(96,165,250,0.12)",
                border: "1px solid rgba(96,165,250,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Award size={20} color="#60a5fa" />
            </div>
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#60a5fa",
              }}
            >
              Certifications
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              {
                title: "React Course",
                issuer: "Scaler",
                color: "#f59e0b",
              },
              {
                title: "Introduction to MERN Stack",
                issuer: "Simplilearn",
                color: "#60a5fa",
              },
            ].map((cert) => (
              <div
                key={cert.title}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "16px",
                  background: "#0d1117",
                  borderRadius: 10,
                  border: "1px solid #21262d",
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 8,
                    background: `${cert.color}15`,
                    border: `1px solid ${cert.color}30`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Award size={16} color={cert.color} />
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#e2e8f0" }}>
                    {cert.title}
                  </div>
                  <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>
                    {cert.issuer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .edu-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
