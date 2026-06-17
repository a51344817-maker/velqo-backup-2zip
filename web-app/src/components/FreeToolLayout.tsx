import type { ReactNode } from "react";
import { useLocation } from "wouter";
import DashboardLayout from "./DashboardLayout";
import logoImg from "../assets/velqo-logo.png";
import type { AuthUser } from "../contexts/AuthContext";

interface FreeToolLayoutProps {
  title: string;
  onBack?: () => void;
  children: ReactNode;
}

export default function FreeToolLayout({ title, onBack, children }: FreeToolLayoutProps) {
  const [, navigate] = useLocation();
  const goBack = onBack ?? (() => navigate("/"));

  return (
    <div style={{ background: "#0a0a0f", minHeight: "100vh", fontFamily: "'Inter', sans-serif", color: "#fff" }}>
      <div style={{
        background: "#0f0f1a",
        borderBottom: "1px solid rgba(139,92,246,0.2)",
        padding: "0 24px",
        height: "62px",
        display: "flex",
        alignItems: "center",
        gap: "14px",
        position: "sticky",
        top: 0,
        zIndex: 100,
        backdropFilter: "blur(12px)",
      }}>
        <button
          onClick={goBack}
          style={{
            background: "#1a1a2e",
            color: "#9ca3af",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "8px",
            padding: "6px 14px",
            cursor: "pointer",
            fontSize: "13px",
            fontWeight: "600",
            flexShrink: 0,
          }}
        >
          ← Back
        </button>

        <img src={logoImg} alt="Velqo" style={{ height: "26px", objectFit: "contain", flexShrink: 0 }} />

        <span style={{
          fontWeight: "800",
          fontSize: "15px",
          background: "linear-gradient(135deg,#8b5cf6,#06b6d4)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          flexShrink: 0,
        }}>
          VELQO AI
        </span>

        <span style={{ color: "rgba(139,92,246,0.4)", fontSize: "16px", flexShrink: 0 }}>|</span>

        <span style={{ color: "#e2e8f0", fontSize: "14px", fontWeight: "600", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {title}
        </span>

        <div style={{ marginLeft: "auto", display: "flex", gap: "10px", alignItems: "center", flexShrink: 0 }}>
          <span style={{
            background: "rgba(34,197,94,0.12)",
            color: "#22c55e",
            border: "1px solid rgba(34,197,94,0.25)",
            padding: "4px 12px",
            borderRadius: "6px",
            fontSize: "12px",
            fontWeight: "700",
          }}>
            ✅ 100% Free
          </span>
          <a
            href="/login"
            style={{
              background: "rgba(139,92,246,0.12)",
              color: "#a78bfa",
              border: "1px solid rgba(139,92,246,0.3)",
              borderRadius: "8px",
              padding: "6px 16px",
              fontSize: "13px",
              fontWeight: "600",
              textDecoration: "none",
            }}
          >
            Login
          </a>
          <a
            href="/register"
            style={{
              background: "linear-gradient(135deg,#8b5cf6,#06b6d4)",
              color: "#fff",
              borderRadius: "8px",
              padding: "7px 16px",
              fontSize: "13px",
              fontWeight: "700",
              textDecoration: "none",
              boxShadow: "0 0 16px rgba(139,92,246,0.3)",
            }}
          >
            Sign Up Free
          </a>
        </div>
      </div>

      <div>{children}</div>
    </div>
  );
}

interface WrapperProps {
  user: AuthUser | null;
  title: string;
  onBack: () => void;
  children: ReactNode;
}

export function FreeToolWrapper({ user, title, onBack, children }: WrapperProps) {
  if (user) return <DashboardLayout title={title}>{children}</DashboardLayout>;
  return <FreeToolLayout title={title} onBack={onBack}>{children}</FreeToolLayout>;
}
