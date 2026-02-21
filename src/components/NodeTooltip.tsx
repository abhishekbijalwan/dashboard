import React from "react";
import type { NodeTooltipProps } from "../types";
import { getPaletteForNode } from "../utils/colors";
import { nodeTooltipStyles } from "../styles/components/NodeTooltip";
export const NodeTooltip: React.FC<NodeTooltipProps> = ({
  node,
  errors,
  position,
  svgWidth,
}) => {
  const palette = getPaletteForNode(node.color, node.isStart);

  return (
    <div
      style={nodeTooltipStyles.container(position, svgWidth, palette.accent)}
    >
      <div style={nodeTooltipStyles.header}>
        <div style={nodeTooltipStyles.indicator(palette.accent)} />
        <span style={nodeTooltipStyles.nodeName}>{node.label}</span>
        {node.isStart && (
          <span style={nodeTooltipStyles.startBadge(palette.accent)}>
            START
          </span>
        )}
      </div>

      <div style={nodeTooltipStyles.description}>
        {node.description || (
          <em style={nodeTooltipStyles.descriptionEmpty}>No description</em>
        )}
      </div>

      <div style={nodeTooltipStyles.nodeId}>
        id:{" "}
        <span style={nodeTooltipStyles.nodeIdValue(palette.text)}>
          {node.id}
        </span>
      </div>

      {node.edges.length > 0 && (
        <div style={nodeTooltipStyles.edgesSection(palette.accent)}>
          <div style={nodeTooltipStyles.edgesTitle}>OUTGOING</div>
          {node.edges.map((edge, i) => (
            <div key={i} style={nodeTooltipStyles.edgeItem}>
              <span style={nodeTooltipStyles.edgeArrow(palette.accent)}>→</span>
              <span style={nodeTooltipStyles.edgeTarget}>{edge.to || "?"}</span>
              {edge.condition && (
                <span style={nodeTooltipStyles.edgeCondition}>
                  · {edge.condition}
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      {errors.length > 0 && (
        <div style={nodeTooltipStyles.errorsSection}>
          {errors.map((error, i) => (
            <div
              key={i}
              style={nodeTooltipStyles.errorItem(error.includes("⚡"))}
            >
              • {error}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

NodeTooltip.displayName = "NodeTooltip";
