import { NODE_RADIUS } from "../../constants";

export const nodeStyles = {
  circle: {
    r: NODE_RADIUS,
    fill: (bgColor: string) => bgColor,
    stroke: (borderColor: string) => borderColor,
    strokeWidth: 2,
    cursor: "pointer" as const,
  },
  selection: {
    r: NODE_RADIUS + 8,
    fill: "none",
    stroke: "rgba(99,102,241,0.4)",
    strokeWidth: 2,
    strokeDasharray: "4,6",
    animation: "orbit 6s linear infinite",
  },
  startIndicator: {
    position: "absolute" as const,
    top: -28,
    left: "50%",
    transform: "translateX(-50%)",
    background: "#fbbf24",
    color: "#1f2937",
    padding: "2px 8px",
    borderRadius: 12,
    fontSize: 9,
    fontWeight: 600,
    whiteSpace: "nowrap" as const,
  },
  errorDot: {
    r: 4,
    fill: "#f87171",
  },
  warningStripes: {
    fill: "url(#warningPattern)",
  },
  port: {
    r: 4,
    fill: "none",
    stroke: "rgba(99,102,241,0.5)",
    strokeWidth: 1,
  },
  label: (textColor: string) => ({
    fontSize: 12,
    fontWeight: 500,
    fill: textColor,
    textAnchor: "middle" as const,
    dy: "0.3em",
    pointerEvents: "none" as const,
    maxWidth: `${NODE_RADIUS * 1.8}px`,
  }),
};
