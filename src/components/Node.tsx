import React from "react";
import type { Node2DProps } from "../types";
import { getPaletteForNode, generateNodeIcon } from "../utils/colors";
import {
  NODE_RADIUS,
  COLOR_ERROR,
  COLOR_WARNING,
  ANIMATION_ORBIT_DURATION,
  ANIMATION_WARN_ROTATE_DURATION,
} from "../constants";
import {
  hasValidationErrors,
  hasValidationWarnings,
} from "../utils/validation";

export const Node: React.FC<Node2DProps> = ({
  node,
  isSel,
  isHov,
  errors,
  onDown,
  onEnter,
  onLeave,
  onPortDown,
}) => {
  const palette = getPaletteForNode(node.color, node.isStart);
  const hasError = hasValidationErrors(errors);
  const hasWarning = hasValidationWarnings(errors);
  const icon = generateNodeIcon(node.label);
  const clipId = `clip-${node.id.replace(/[^a-z0-9]/gi, "_")}`;
  const warnPatternId = `warn-${node.id.replace(/[^a-z0-9]/gi, "_")}`;

  const borderColor = hasError
    ? COLOR_ERROR
    : isSel
      ? "#ffffff"
      : palette.accent;
  const borderWidth = isSel || hasError ? 2.5 : 2;

  return (
    <g
      transform={`translate(${node.x},${node.y})`}
      onMouseDown={(e) => onDown(e, node.id)}
      onMouseEnter={() => onEnter(node.id)}
      onMouseLeave={onLeave}
      style={{ cursor: "grab" } as React.CSSProperties}
    >
      <defs>
        <clipPath id={clipId}>
          <circle r={NODE_RADIUS} />
        </clipPath>

        {hasWarning && (
          <pattern
            id={warnPatternId}
            width="10"
            height="10"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <rect width="10" height="10" fill="transparent" />
            <rect width="3" height="10" fill={COLOR_WARNING} opacity="0.18" />
          </pattern>
        )}
      </defs>

      {isSel && (
        <circle
          r={NODE_RADIUS + 9}
          fill="none"
          stroke={palette.accent}
          strokeWidth="1.5"
          strokeDasharray="4 3"
          opacity="0.65"
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 0 0"
            to="360 0 0"
            dur={ANIMATION_ORBIT_DURATION}
            repeatCount="indefinite"
          />
        </circle>
      )}

      {node.isStart && !isSel && (
        <circle
          r={NODE_RADIUS + 6}
          fill="none"
          stroke={palette.accent}
          strokeWidth="1"
          strokeDasharray="2 5"
          opacity="0.4"
        />
      )}

      <circle r={NODE_RADIUS} fill={palette.bg} />

      {hasWarning && (
        <circle
          r={NODE_RADIUS}
          clipPath={`url(#${clipId})`}
          fill={`url(#${warnPatternId})`}
        />
      )}

      {hasWarning && !hasError && (
        <circle
          r={NODE_RADIUS}
          fill="none"
          stroke={COLOR_WARNING}
          strokeWidth="2"
          strokeDasharray="5 3"
          opacity="0.7"
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 0 0"
            to="-360 0 0"
            dur={ANIMATION_WARN_ROTATE_DURATION}
            repeatCount="indefinite"
          />
        </circle>
      )}

      <circle
        r={NODE_RADIUS}
        fill="none"
        stroke={borderColor}
        strokeWidth={borderWidth}
        opacity={isHov || isSel ? 1 : 0.75}
      />

      <text
        y="1"
        textAnchor="middle"
        dominantBaseline="middle"
        fontFamily="'Outfit', sans-serif"
        fontWeight="700"
        fontSize={icon.length > 1 ? 13 : 16}
        fill={isHov || isSel ? palette.text : palette.accent}
        opacity={isHov || isSel ? 1 : 0.85}
        style={
          { pointerEvents: "none", userSelect: "none" } as React.CSSProperties
        }
      >
        {icon}
      </text>

      <text
        y={NODE_RADIUS + 15}
        textAnchor="middle"
        fontFamily="'Outfit', sans-serif"
        fontWeight="600"
        fontSize={10}
        fill={isHov || isSel ? "#e2e8f0" : "#5a6a80"}
        style={
          { pointerEvents: "none", userSelect: "none" } as React.CSSProperties
        }
      >
        {node.label.length > 11 ? node.label.slice(0, 10) + "…" : node.label}
      </text>

      {node.isStart && (
        <g>
          <rect
            x={-17}
            y={-NODE_RADIUS - 16}
            width={34}
            height={12}
            rx={5}
            fill={palette.accent}
          />
          <text
            x={0}
            y={-NODE_RADIUS - 9}
            textAnchor="middle"
            dominantBaseline="middle"
            fontFamily="'Outfit', sans-serif"
            fontSize={6.5}
            fontWeight="800"
            fill="#050709"
            letterSpacing="0.08em"
            style={{ pointerEvents: "none" } as React.CSSProperties}
          >
            START
          </text>
        </g>
      )}

      {hasError && (
        <circle
          cx={NODE_RADIUS - 2}
          cy={-NODE_RADIUS + 2}
          r={4.5}
          fill={COLOR_ERROR}
          stroke="#0a0d14"
          strokeWidth="1.5"
        />
      )}

      {hasWarning && !hasError && (
        <g transform={`translate(${NODE_RADIUS - 2}, ${-NODE_RADIUS + 2})`}>
          <circle
            r={5}
            fill={COLOR_WARNING}
            stroke="#0a0d14"
            strokeWidth="1.5"
          />
          <text
            textAnchor="middle"
            dominantBaseline="middle"
            y="0.5"
            fontSize={6.5}
            fontWeight="900"
            fill="#0a0d14"
            style={{ pointerEvents: "none" } as React.CSSProperties}
          >
            !
          </text>
        </g>
      )}

      <g
        transform={`translate(${NODE_RADIUS + 5}, 0)`}
        onMouseDown={(e) => {
          e.stopPropagation();
          onPortDown(node.id);
        }}
        style={{ cursor: "crosshair" } as React.CSSProperties}
      >
        <circle
          r={6}
          fill="#0f172a"
          stroke={palette.accent}
          strokeWidth="1.5"
          opacity="0.9"
        />
        <line
          x1={-2.5}
          y1={0}
          x2={2.5}
          y2={0}
          stroke={palette.accent}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1={0}
          y1={-2.5}
          x2={0}
          y2={2.5}
          stroke={palette.accent}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>
    </g>
  );
};

Node.displayName = "Node";
