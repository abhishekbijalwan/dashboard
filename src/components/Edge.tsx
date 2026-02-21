import React from "react";
import type { EdgeProps } from "../types";
import { ANIMATION_DASH_DURATION } from "../constants";

export const Edge: React.FC<EdgeProps> = ({
  edge,
  isSel,
  isDraggingThis,
  hasCustomBend,
  onCPDown,
  onCPDblClick,
}) => {
  const ec = edge.pal.accent;

  return (
    <g key={edge.key}>
      <path
        d={edge.d}
        fill="none"
        stroke={isSel ? "#fff" : ec}
        strokeWidth={isSel ? 14 : 9}
        opacity={isSel ? 0.07 : 0.03}
      />

      <path
        d={edge.d}
        fill="none"
        stroke={isSel ? "#fff" : ec}
        strokeWidth={isSel ? 7 : 4}
        opacity={isSel ? 0.16 : 0.08}
      />

      <path
        d={edge.d}
        fill="none"
        stroke={isSel ? "#e2e8f0" : ec}
        strokeWidth={isSel ? 2.5 : 2}
        opacity={isSel ? 1 : 0.7}
        strokeDasharray={isSel ? "8 5" : "none"}
        style={
          isSel
            ? { animation: `dash ${ANIMATION_DASH_DURATION} linear infinite` }
            : {}
        }
        markerEnd={`url(#arr-${edge.key})`}
      />

      <g
        onMouseDown={(e) => onCPDown(e, edge.key)}
        onDoubleClick={(e) => onCPDblClick(e, edge.key)}
        style={{ cursor: "grab" } as React.CSSProperties}
      >
        {hasCustomBend && (
          <>
            <line
              x1={edge.x1}
              y1={edge.y1}
              x2={edge.ex}
              y2={edge.ey}
              stroke={ec}
              strokeWidth="0.75"
              strokeDasharray="3 3"
              opacity="0.2"
            />
            <line
              x1={edge.x2}
              y1={edge.y2}
              x2={edge.ex}
              y2={edge.ey}
              stroke={ec}
              strokeWidth="0.75"
              strokeDasharray="3 3"
              opacity="0.2"
            />
          </>
        )}

        <circle cx={edge.ex} cy={edge.ey} r={10} fill="transparent" />

        <circle
          cx={edge.ex}
          cy={edge.ey}
          r={isDraggingThis ? 6 : hasCustomBend ? 5 : 4}
          fill={isDraggingThis ? ec : "#0d1117"}
          stroke={ec}
          strokeWidth={isDraggingThis ? 2 : 1.5}
          opacity={isDraggingThis ? 1 : hasCustomBend ? 0.9 : 0.4}
        />

        {hasCustomBend && !isDraggingThis && (
          <circle cx={edge.ex} cy={edge.ey} r={2} fill={ec} opacity="0.85" />
        )}
      </g>

      {edge.condition &&
        (() => {
          const conditionLength = edge.condition.length;
          const pillWidth = conditionLength * 6.2 + 18;
          const pillHeight = 19;

          return (
            <g style={{ pointerEvents: "none" } as React.CSSProperties}>
              <rect
                x={edge.lx - pillWidth / 2}
                y={edge.ly - pillHeight / 2}
                width={pillWidth}
                height={pillHeight}
                rx={9.5}
                fill="#0a0d14"
                stroke={isSel ? "#e2e8f0" : ec}
                strokeWidth={isSel ? 1.5 : 1}
                opacity="0.98"
              />
              <text
                x={edge.lx}
                y={edge.ly + 0.5}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize={9}
                fontFamily="'JetBrains Mono', monospace"
                fill={isSel ? "#f1f5f9" : ec}
                fontWeight="500"
              >
                {edge.condition}
              </text>
            </g>
          );
        })()}
    </g>
  );
};

Edge.displayName = "Edge";
