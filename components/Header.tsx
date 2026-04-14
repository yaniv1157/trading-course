"use client";

import { useRouter, usePathname } from "next/navigation";
import { useProgressStore } from "@/stores/trading-progress-store";
import { useHydration } from "@/hooks/use-hydration";
import { getXPProgress } from "@/lib/xp-calculator";

const NAV_ITEMS = [
  { href: "/", label: "ראשי", icon: "🏠" },
  { href: "/learn", label: "קורס", icon: "📈" },
  { href: "/dashboard", label: "התקדמות", icon: "📊" },
  { href: "/simulator", label: "סימולטור", icon: "🎮" },
  { href: "/flashcards", label: "כרטיסיות", icon: "🃏" },
  { href: "/glossary", label: "מילון", icon: "📖" },
];

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const hydrated = useHydration();
  const { progress } = useProgressStore();

  const xpProgress = hydrated ? getXPProgress(progress.xp) : { current: 0, needed: 100, percent: 0 };

  return (
    <header
      style={{
        backgroundColor: "var(--color-navy-dark)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 16px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "56px" }}>
          {/* Logo */}
          <button
            onClick={() => router.push("/")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
            }}
          >
            <span style={{ fontSize: "24px" }}>📈</span>
            <span
              style={{
                fontFamily: "var(--font-rubik)",
                fontWeight: 700,
                fontSize: "18px",
                color: "#FFFFFF",
                letterSpacing: "-0.02em",
              }}
            >
              Trading Course
            </span>
          </button>

          {/* Navigation */}
          <nav style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <button
                  key={item.href}
                  onClick={() => router.push(item.href)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "6px 14px",
                    borderRadius: "6px",
                    fontSize: "15px",
                    fontWeight: isActive ? 700 : 500,
                    color: isActive ? "var(--color-accent)" : "rgba(255,255,255,0.6)",
                    backgroundColor: isActive ? "rgba(255,211,0,0.1)" : "transparent",
                    border: "none",
                    cursor: "pointer",
                    transition: "all 150ms ease",
                    fontFamily: "var(--font-heebo)",
                  }}
                >
                  <span style={{ fontSize: "16px" }}>{item.icon}</span>
                  <span className="hidden md:inline">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* XP Badge */}
          {hydrated && (
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  backgroundColor: "rgba(255,255,255,0.06)",
                  borderRadius: "20px",
                  padding: "4px 14px 4px 8px",
                }}
              >
                <span
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    backgroundColor: "var(--color-primary)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "13px",
                    fontWeight: 800,
                    color: "#FFF",
                  }}
                >
                  {progress.level}
                </span>
                <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", lineHeight: 1 }}>
                    {progress.xp} XP
                  </span>
                  <div
                    style={{
                      width: "60px",
                      height: "3px",
                      backgroundColor: "rgba(255,255,255,0.15)",
                      borderRadius: "2px",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${xpProgress.percent}%`,
                        height: "100%",
                        backgroundColor: "var(--color-accent)",
                        borderRadius: "2px",
                        transition: "width 300ms ease",
                      }}
                    />
                  </div>
                </div>
              </div>
              {progress.currentStreak > 0 && (
                <span style={{ fontSize: "14px", color: "var(--color-warning)" }}>
                  🔥 {progress.currentStreak}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
