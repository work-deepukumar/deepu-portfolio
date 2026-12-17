"use client";
import { useReveal } from "@/hooks/useReveal";

const SKILL_CATEGORIES = [
  {
    label: "Languages",
    color: "#f59e0b",
    skills: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
  },
  {
    label: "Frontend Engineering",
    color: "#60a5fa",
    skills: [
      "React.js", "Next.js", "React Hooks", "Frontend Architecture",
      "Reusable Components", "Responsive Web Design", "REST APIs", "GraphQL",
    ],
  },
  {
    label: "State Management",
    color: "#a78bfa",
    skills: ["Redux Toolkit", "Zustand", "Context API"],
  },
  {
    label: "Performance Optimization",
    color: "#34d399",
    skills: [
      "SSR", "CSR", "SSG", "ISR", "Caching", "Lazy Loading",
      "Code Splitting", "Memoization", "Bundle Optimization",
      "Debouncing", "Throttling",
    ],
  },
  {
    label: "UI Frameworks & Libraries",
    color: "#fb7185",
    skills: ["Material UI", "Tailwind CSS", "Ant Design", "Formik", "Yup"],
  },
  {
    label: "Tools & Platforms",
    color: "#fbbf24",
    skills: ["Git", "GitHub", "Vercel", "Postman", "JIRA", "Sentry", "Chrome DevTools", "Lighthouse"],
  },
  {
    label: "Analytics & Integrations",
    color: "#38bdf8",
    skills: ["GA4", "GTM", "CleverTap", "Razorpay", "Magento", "Strapi CMS"],
  },
  {
    label: "Additional Knowledge",
    color: "#94a3b8",
    skills: ["Node.js", "Express.js", "MongoDB", "AI-Assisted Development", "Prompt Engineering"],
  },
];

export default function Skills() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="skills"
      ref={ref}
      className={`section-reveal ${visible ? "visible" : ""}`}
      style={{
        padding: "96px 24px",
        background: "rgba(22,27,34,0.5)",
        borderTop: "1px solid #21262d",
        borderBottom: "1px solid #21262d",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <p className="section-label">Technical Expertise</p>
          <h2 className="section-title">Skills & Technologies</h2>
          <div className="divider" style={{ margin: "14px auto 0" }} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          {SKILL_CATEGORIES.map(({ label, color, skills }) => (
            <div key={label}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 14,
                }}
              >
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: color,
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#64748b",
                  }}
                >
                  {label}
                </span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="skill-pill"
                    style={{
                      borderColor: `${color}30`,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
