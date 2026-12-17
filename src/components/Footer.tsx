export default function Footer() {
  return (
    <footer
      style={{
        padding: "28px 24px",
        borderTop: "1px solid #21262d",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 12,
        maxWidth: 1200,
        margin: "0 auto",
      }}
    >
      <span style={{ fontSize: 14, color: "#475569" }}>
        © 2025 Deepu Kumar. All rights reserved.
      </span>
      <span style={{ fontSize: 13, color: "#334155" }}>
        Built with Next.js · Deployed on Vercel
      </span>
    </footer>
  );
}
