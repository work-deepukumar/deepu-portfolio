"use client";
import { useReveal } from "@/hooks/useReveal";
import { ShoppingBag, Sparkles } from "lucide-react";

const PROJECTS = [
  {
    icon: ShoppingBag,
    name: "Foodstories",
    type: "Premium E-commerce Platform",
    stack: ["Next.js", "Magento", "TypeScript", "Redux Toolkit"],
    color: "#f59e0b",
    points: [
      "Developed and optimized critical shopping workflows — product discovery, cart, checkout, delivery, and promotional features.",
      "Implemented caching strategies, persisted state management, and API optimization to achieve near-instant rendering.",
      "Integrated GA4, GTM, and CleverTap analytics alongside production monitoring for real-time performance tracking.",
      "Resolved production issues and maintained high availability across a high-traffic platform.",
    ],
  },
  {
    icon: Sparkles,
    name: "Shoppers Stop Beauty",
    type: "E-commerce Platform",
    stack: ["Next.js", "Strapi CMS", "TypeScript", "React.js"],
    color: "#60a5fa",
    points: [
      "Built CMS-driven interfaces with dynamic content management powered by Strapi CMS APIs.",
      "Developed customer account modules, loyalty programs, and authentication flows from scratch.",
      "Created reusable e-commerce component library for scalable frontend development across the platform.",
      "Architected a modular frontend structure that enables team-wide development with minimal conflicts.",
    ],
  },
];

export default function Projects() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="projects"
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
        <p className="section-label">Work</p>
        <h2 className="section-title">Key Projects</h2>
        <div className="divider" />

        <div
          style={{
            marginTop: 48,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 24,
          }}
          className="projects-grid"
        >
          {PROJECTS.map(({ icon: Icon, name, type, stack, color, points }) => (
            <div
              key={name}
              className="card"
              style={{ padding: "32px" }}
            >
              {/* Header */}
              <div style={{ display: "flex", alignItems: "flex-start", gap: 16, marginBottom: 20 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: `${color}15`,
                    border: `1px solid ${color}30`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Icon size={22} color={color} />
                </div>
                <div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: "#e2e8f0", letterSpacing: "-0.3px" }}>
                    {name}
                  </h3>
                  <p style={{ fontSize: 13, color: "#64748b", marginTop: 3 }}>{type}</p>
                </div>
              </div>

              {/* Tech stack */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
                {stack.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: color,
                      background: `${color}10`,
                      border: `1px solid ${color}25`,
                      padding: "3px 10px",
                      borderRadius: 100,
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Points */}
              <ul style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {points.map((point, i) => (
                  <li
                    key={i}
                    style={{
                      display: "flex",
                      gap: 10,
                      fontSize: 13.5,
                      color: "#94a3b8",
                      lineHeight: 1.6,
                    }}
                  >
                    <span style={{ color, marginTop: 6, flexShrink: 0, fontSize: 7 }}>◆</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .projects-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
