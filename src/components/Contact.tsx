"use client";
import { useReveal } from "@/hooks/useReveal";
import { Mail, Phone, MessageCircle, MapPin, Download } from "lucide-react";

const CONTACTS = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+91 7973028886",
    href: "https://wa.me/917973028886",
    desc: "Chat on WhatsApp",
    color: "#22c55e",
    bg: "rgba(34,197,94,0.08)",
    border: "rgba(34,197,94,0.2)",
  },
  {
    icon: Mail,
    label: "Email",
    value: "work.deepukumar@gmail.com",
    href: "mailto:work.deepukumar@gmail.com",
    desc: "Send me an email",
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.08)",
    border: "rgba(245,158,11,0.2)",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 7973028886",
    href: "tel:+917973028886",
    desc: "Give me a call",
    color: "#818cf8",
    bg: "rgba(129,140,248,0.08)",
    border: "rgba(129,140,248,0.2)",
  },
];

export default function Contact() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="contact"
      ref={ref}
      className={`section-reveal ${visible ? "visible" : ""}`}
      style={{
        padding: "96px 24px 80px",
        background: "rgba(22,27,34,0.5)",
        borderTop: "1px solid #21262d",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <p className="section-label">Get In Touch</p>
          <h2 className="section-title">Let&apos;s Work Together</h2>
          <div className="divider" style={{ margin: "14px auto 0" }} />
          <p
            style={{
              marginTop: 20,
              color: "#64748b",
              fontSize: 15,
              maxWidth: 480,
              margin: "20px auto 0",
              lineHeight: 1.7,
            }}
          >
            I&apos;m open to full-time roles and freelance projects. Feel free to
            reach out through any channel below.
          </p>
        </div>

        {/* Contact cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 20,
            marginBottom: 48,
          }}
          className="contact-grid"
        >
          {CONTACTS.map(({ icon: Icon, label, value, href, desc, color, bg, border }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 16,
                padding: "32px 24px",
                background: "#161b22",
                border: `1px solid #21262d`,
                borderRadius: 14,
                textDecoration: "none",
                textAlign: "center",
                transition: "all 0.25s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.borderColor = border;
                (e.currentTarget as HTMLAnchorElement).style.background = bg;
                (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-4px)";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = `0 12px 40px rgba(0,0,0,0.3)`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.borderColor = "#21262d";
                (e.currentTarget as HTMLAnchorElement).style.background = "#161b22";
                (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "none";
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 14,
                  background: bg,
                  border: `1px solid ${border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon size={24} color={color} />
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#64748b" }}>
                  {label}
                </div>
                <div style={{ fontSize: 15, fontWeight: 600, color: "#e2e8f0", marginTop: 6 }}>
                  {value}
                </div>
                <div style={{ fontSize: 13, color: color, marginTop: 4 }}>{desc}</div>
              </div>
            </a>
          ))}
        </div>

        {/* Location + Resume download */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 24,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#64748b", fontSize: 14 }}>
            <MapPin size={15} color="#f59e0b" />
            India — Available for remote & onsite roles
          </div>
          <a href="/resume.pdf" download className="btn-primary">
            <Download size={16} />
            Download Resume
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
        @media (min-width: 480px) and (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </section>
  );
}
