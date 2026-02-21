import React from "react";
import type {
  RenderedEdge,
  Node as NodeType,
  EdgeDragState,
  PanState,
} from "../types";
import { Node, Edge, NodeTooltip } from "./index";
import { NODE_RADIUS } from "../constants";
import { canvasStyles } from "../styles/components/Canvas";

interface CanvasProps {
  nodes: NodeType[];
  allEdges: RenderedEdge[];
  selected: string | null;
  selectedEdge: string | null;
  hovered: string | null;
  dragging: string | null;
  draggingEdge: EdgeDragState | null;
  connecting: string | null;
  pan: PanState;
  errors: Record<string, string[]>;
  svgWidth: number;
  onSvgDown: (e: React.MouseEvent<SVGSVGElement>) => void;
  onMouseMove: (e: React.MouseEvent<SVGSVGElement>) => void;
  onMouseUp: () => void;
  onNodeDown: (e: React.MouseEvent<SVGGElement>, nodeId: string) => void;
  onNodeEnter: (nodeId: string) => void;
  onNodeLeave: () => void;
  onPortDown: (nodeId: string) => void;
  onEdgeCPDown: (e: React.MouseEvent<SVGGElement>, key: string) => void;
  onEdgeCPDblClick: (e: React.MouseEvent<SVGGElement>, key: string) => void;
  svgRef: React.RefObject<SVGSVGElement>;
}

export const Canvas: React.FC<CanvasProps> = ({
  nodes,
  allEdges,
  selected,
  selectedEdge,
  hovered,
  dragging,
  draggingEdge,
  connecting,
  pan,
  errors,
  svgWidth,
  onSvgDown,
  onMouseMove,
  onMouseUp,
  onNodeDown,
  onNodeEnter,
  onNodeLeave,
  onPortDown,
  onEdgeCPDown,
  onEdgeCPDblClick,
  svgRef,
}) => {
  const hoveredNode = nodes.find((n) => n.id === hovered);

  const cursorStyle = connecting
    ? "crosshair"
    : draggingEdge
      ? "grabbing"
      : "grab";

  return (
    <div style={canvasStyles.container}>
      <div style={canvasStyles.gridBackground} />

      <svg
        ref={svgRef}
        width="100%"
        height="100%"
        onMouseDown={onSvgDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        style={canvasStyles.svgElement(cursorStyle)}
      >
        <defs>
          {allEdges.map((edge) => (
            <marker
              key={`arr-${edge.key}`}
              id={`arr-${edge.key}`}
              markerWidth="8"
              markerHeight="7"
              refX="7"
              refY="3.5"
              orient="auto"
            >
              <polygon
                points="0 0,8 3.5,0 7"
                fill={
                  selected === edge.fromId || selected === edge.toId
                    ? "#e2e8f0"
                    : edge.pal.accent
                }
              />
            </marker>
          ))}
        </defs>

        <rect width="100%" height="100%" fill="transparent" />

        <g transform={`translate(${pan.x},${pan.y})`}>
          {allEdges.map((edge) => {
            const isDraggingThis = draggingEdge?.key === edge.key;
            const hasCustomBend = isDraggingThis;
            const isSel =
              Boolean(selectedEdge === edge.key) ||
              (Boolean(selected) && (selected === edge.fromId || selected === edge.toId));

            return (
              <Edge
                key={edge.key}
                edge={edge}
                isSel={isSel}
                isDraggingThis={isDraggingThis}
                hasCustomBend={hasCustomBend}
                onCPDown={onEdgeCPDown}
                onCPDblClick={onEdgeCPDblClick}
              />
            );
          })}

          {nodes.map((node) => (
            <Node
              key={node.id}
              node={node}
              isSel={selected === node.id}
              isHov={hovered === node.id}
              errors={errors[node.id] || []}
              onDown={onNodeDown}
              onEnter={onNodeEnter}
              onLeave={onNodeLeave}
              onPortDown={onPortDown}
            />
          ))}
        </g>
      </svg>

      {hoveredNode && !dragging && (
        <NodeTooltip
          node={hoveredNode}
          errors={errors[hoveredNode.id] || []}
          position={{
            left: Math.min(
              hoveredNode.x + pan.x + NODE_RADIUS + 20,
              svgWidth - 250,
            ),
            top: Math.max(hoveredNode.y + pan.y - 90, 60),
          }}
          svgWidth={svgWidth}
        />
      )}

      {connecting && (
        <div style={canvasStyles.connectionIndicator}>
          Click a node to connect · Esc to cancel
        </div>
      )}

      <div style={canvasStyles.helpTextContainer}>
        {[
          "Drag nodes",
          "+ port → connect",
          "Drag edge handle to bend",
          "Dbl-click handle to reset",
          "Del removes selected",
        ].map((text, i) => (
          <div key={i} style={canvasStyles.helpTextBadge}>
            {text}
          </div>
        ))}
      </div>
    </div>
  );
};

Canvas.displayName = "Canvas";
