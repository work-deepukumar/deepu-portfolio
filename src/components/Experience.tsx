"use client";
import { useReveal } from "@/hooks/useReveal";
import { Briefcase } from "lucide-react";

const EXPERIENCES = [
  {
    title: "Associate Software Engineer",
    company: "Unthinkable Solutions",
    period: "Jul 2022 – Present",
    type: "Full-time",
    points: [
      "Developed scalable enterprise and e-commerce applications using React.js, Next.js, and TypeScript, with modular frontend architecture and reusable components.",
      "Improved e-commerce cart experience by reducing initial content visibility time from 10–15 seconds to near-instant rendering using persisted state and background API synchronization.",
      "Implemented performance optimization using SSR, ISR, caching, lazy loading, code splitting, and memoization, along with debouncing and optimistic UI updates.",
      "Managed complex application states using Redux Toolkit, Zustand, and Context API to improve data flow and rendering efficiency.",
      "Developed e-commerce workflows covering product listings, cart management, checkout, payment integration, promotions, and inventory validation.",
      "Integrated third-party services, resolved production issues, and collaborated with cross-functional teams in Agile environments.",
    ],
  },
  {
    title: "Software Developer",
    company: "iBusiness Software",
    period: "Feb 2020 – Jul 2022",
    type: "Full-time",
    points: [
      "Developed responsive and interactive web applications using React.js, JavaScript, HTML5, and CSS3.",
      "Built reusable UI components and integrated REST APIs to support application functionality and business workflows.",
      "Worked with Node.js and Express.js for backend functionality and API integration.",
    ],
  },
];

export default function Experience() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="experience"
      ref={ref}
      className={`section-reveal ${visible ? "visible" : ""}`}
      style={{ padding: "96px 24px", maxWidth: 1200, margin: "0 auto" }}
    >
      <p className="section-label">Career</p>
      <h2 className="section-title">Work Experience</h2>
      <div className="divider" />

      <div
        style={{
          marginTop: 48,
          display: "flex",
          flexDirection: "column",
          gap: 32,
        }}
      >
        {EXPERIENCES.map((exp, i) => (
          <div
            key={exp.company}
            style={{ display: "flex", gap: 24 }}
            className="exp-row"
          >
            {/* Timeline */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 4 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background: i === 0 ? "rgba(245,158,11,0.15)" : "rgba(100,116,139,0.15)",
                  border: `2px solid ${i === 0 ? "rgba(245,158,11,0.5)" : "#21262d"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Briefcase size={16} color={i === 0 ? "#f59e0b" : "#64748b"} />
              </div>
              {i < EXPERIENCES.length - 1 && (
                <div
                  style={{
                    width: 2,
                    flex: 1,
                    background: "linear-gradient(to bottom, rgba(245,158,11,0.3), #21262d)",
                    marginTop: 8,
                    minHeight: 32,
                  }}
                />
              )}
            </div>

            {/* Content */}
            <div className="card" style={{ flex: 1, padding: "28px 32px", marginBottom: 0 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                  gap: 12,
                  marginBottom: 20,
                }}
              >
                <div>
                  <h3
                    style={{
                      fontSize: 18,
                      fontWeight: 700,
                      color: "#e2e8f0",
                      letterSpacing: "-0.3px",
                    }}
                  >
                    {exp.title}
                  </h3>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 6 }}>
                    <span style={{ fontSize: 14, color: "#f59e0b", fontWeight: 600 }}>
                      {exp.company}
                    </span>
                    <span
                      style={{
                        fontSize: 11,
                        color: "#0d1117",
                        background: i === 0 ? "#f59e0b" : "#64748b",
                        padding: "2px 8px",
                        borderRadius: 100,
                        fontWeight: 600,
                      }}
                    >
                      {exp.type}
                    </span>
                  </div>
                </div>
                <span
                  style={{
                    fontSize: 13,
                    color: "#64748b",
                    fontWeight: 500,
                    background: "#21262d",
                    padding: "4px 12px",
                    borderRadius: 6,
                    whiteSpace: "nowrap",
                  }}
                >
                  {exp.period}
                </span>
              </div>

              <ul style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {exp.points.map((point, j) => (
                  <li
                    key={j}
                    style={{
                      display: "flex",
                      gap: 12,
                      fontSize: 14,
                      color: "#94a3b8",
                      lineHeight: 1.65,
                    }}
                  >
                    <span
                      style={{
                        color: "#f59e0b",
                        marginTop: 7,
                        flexShrink: 0,
                        fontSize: 8,
                      }}
                    >
                      ◆
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 600px) {
          .exp-row { flex-direction: column !important; }
        }
      `}</style>
    </section>
  );
}
