// TAICC Dashboard — Design Token Reader
// 用法：
//   import { taiccColors } from "./components/theme.js";
//   const c = taiccColors(dark);

export function taiccColors(isDark) {
  if (isDark) {
    return {
      primary:    "#60a5fa",
      secondary:  "#a5b4fc",
      positive:   "#34d399",
      negative:   "#f87171",
      accent:     "#fbbf24",
      muted:      "#888",
      // 年齡層色盤
      age: ["#93c5fd", "#a5b4fc", "#c4b5fd", "#f9a8d4", "#fca5a5", "#fcd34d"],
      // 平台色盤
      platform: ["#60a5fa", "#34d399", "#fbbf24", "#f87171", "#a78bfa", "#fb923c", "#22d3ee", "#e879f9"],
    };
  }
  return {
    primary:    "#2563eb",
    secondary:  "#6366f1",
    positive:   "#059669",
    negative:   "#dc2626",
    accent:     "#d97706",
    muted:      "#666",
    age: ["#3b82f6", "#6366f1", "#8b5cf6", "#ec4899", "#ef4444", "#f59e0b"],
    platform: ["#2563eb", "#059669", "#d97706", "#dc2626", "#7c3aed", "#ea580c", "#0891b2", "#c026d3"],
  };
}
