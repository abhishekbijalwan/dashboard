/**
 * @fileoverview Shared style objects for consistent UI styling
 */

export const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: 9,
  color: "#cedaec",
  marginBottom: 3,
  fontWeight: 700,
  letterSpacing: "0.08em",
};

export const inputStyle = (hasError: boolean): React.CSSProperties => ({
  width: "100%",
  background: "#070b12",
  color: "#94a3b8",
  border: `1px solid ${hasError ? "rgba(239,68,68,0.4)" : "#1e293b"}`,
  borderRadius: 8,
  padding: "7px 10px",
  fontSize: 12,
  fontFamily: "'Outfit', sans-serif",
  outline: "none",
  display: "block",
});

export const smallButtonStyle = (
  bgColor: string,
  textColor: string,
  borderColor?: string,
): React.CSSProperties => ({
  background: bgColor,
  color: textColor,
  border: `1px solid ${borderColor || textColor + "22"}`,
  borderRadius: 8,
  padding: "5px 11px",
  fontSize: 11,
  fontWeight: 600,
  cursor: "pointer",
});

export const headerButtonStyle = (
  active: boolean,
  accentColor: string,
): React.CSSProperties => ({
  background: active ? `${accentColor}18` : "transparent",
  color: active ? accentColor : "#475569",
  border: `1px solid ${active ? accentColor + "30" : "#1e293b"}`,
  borderRadius: 7,
  padding: "5px 11px",
  fontSize: 11,
  fontWeight: 500,
  cursor: "pointer",
});

export const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500&display=swap');

  * { box-sizing: border-box }

  ::-webkit-scrollbar { width: 4px; height: 4px }
  ::-webkit-scrollbar-track { background: #0f172a }
  ::-webkit-scrollbar-thumb { background: #1e3a5f; border-radius: 2px }

  @keyframes dash   { to { stroke-dashoffset: -20 } }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(6px) } to { opacity: 1; transform: translateY(0) } }
  @keyframes slideIn { from { opacity: 0; transform: translateX(16px) } to { opacity: 1; transform: translateX(0) } }
  @keyframes flow-particle {
    0%   { offset-distance: 0%; opacity: 0 }
    5%   { opacity: 1 }
    95%  { opacity: 1 }
    100% { offset-distance: 100%; opacity: 0 }
  }

  .json-key { color: #7dd3fc }
  .json-value { color: #86efac }
  .json-boolean { color: #fbbf24 }
  .json-null { color: #f87171 }
  .json-number { color: #c084fc }
`;
