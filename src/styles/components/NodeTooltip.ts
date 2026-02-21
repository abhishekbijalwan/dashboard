import { Z_TOOLTIP } from "../../constants";

export const nodeTooltipStyles = {
  container: (
    position: { left: number; top: number },
    svgWidth: number,
    accentColor: string,
  ) => ({
    position: "absolute" as const,
    left: Math.min(position.left, svgWidth - 250),
    top: Math.max(position.top, 60),
    background: "#0d1117",
    border: `1px solid ${accentColor}30`,
    borderRadius: 12,
    padding: "13px 15px",
    boxShadow: `0 0 0 1px ${accentColor}18, 0 8px 32px rgba(0,0,0,0.5)`,
    minWidth: 188,
    maxWidth: 248,
    pointerEvents: "none" as const,
    zIndex: Z_TOOLTIP,
    animation: "fadeUp 0.15s ease",
  }),
  header: {
    display: "flex" as const,
    alignItems: "center" as const,
    gap: 8,
    marginBottom: 10,
  },
  indicator: (color: string) => ({
    width: 10,
    height: 10,
    borderRadius: "50%",
    background: color,
    flexShrink: 0,
  }),
  nodeName: {
    fontSize: 13,
    fontWeight: 700,
    color: "#f1f5f9",
  },
  startBadge: (accentColor: string) => ({
    background: accentColor,
    color: "#0a0d14",
    fontSize: 9,
    padding: "1px 7px",
    borderRadius: 10,
    fontWeight: 800,
  }),
  description: {
    fontSize: 11,
    color: "#64748b",
    marginBottom: 9,
    lineHeight: 1.55,
  },
  descriptionEmpty: {
    color: "#cedaec",
    fontStyle: "italic" as const,
  },
  nodeId: {
    fontSize: 9.5,
    color: "#475569",
    fontFamily: "'JetBrains Mono', monospace",
    marginBottom: 8,
  },
  nodeIdValue: (color: string) => ({
    color,
  }),
  edgesSection: (accentColor: string) => ({
    paddingTop: 8,
    borderTop: `1px solid ${accentColor}18`,
  }),
  edgesTitle: {
    fontSize: 9,
    color: "#cedaec",
    fontWeight: 700,
    letterSpacing: "0.08em",
    marginBottom: 5,
  },
  edgeItem: {
    fontSize: 10,
    display: "flex" as const,
    alignItems: "center" as const,
    gap: 5,
    marginBottom: 3,
  },
  edgeArrow: (color: string) => ({
    color,
  }),
  edgeTarget: {
    fontFamily: "'JetBrains Mono', monospace",
    color: "#94a3b8",
  },
  edgeCondition: {
    color: "#cedaec",
  },
  errorsSection: {
    marginTop: 9,
    paddingTop: 9,
    borderTop: "1px solid rgba(239,68,68,0.15)",
  },
  errorItem: (isWarning: boolean) => ({
    fontSize: 10,
    color: isWarning ? "#eab308" : "#f87171",
  }),
};
