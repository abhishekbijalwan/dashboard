/**
 * @fileoverview Edge geometry calculations for SVG rendering
 */

import type { EdgeControlPoint, EdgeGeometry, Node } from "../types";
import { NODE_RADIUS, GRID_SIZE } from "../constants";

/**
 * Snap a coordinate to grid
 * @param value - Coordinate value
 * @returns Snapped coordinate
 */
export function snapToGrid(value: number): number {
  return Math.round(value / GRID_SIZE) * GRID_SIZE;
}

/**
 * Calculate edge geometry (path and positions) between two nodes
 * Uses elbow path: horizontal then vertical with customizable bend point
 *
 * @param sourceNode - Starting node
 * @param destinationNode - Ending node
 * @param bendOffset - Custom offset for the elbow {dx, dy}
 * @returns Complete edge geometry including SVG path and positions
 */
export function calculateEdgeGeometry(
  sourceNode: Node,
  destinationNode: Node,
  bendOffset?: EdgeControlPoint,
): EdgeGeometry {
  const dx = destinationNode.x - sourceNode.x;
  const dy = destinationNode.y - sourceNode.y;
  const length = Math.hypot(dx, dy) || 1;
  const unitX = dx / length;
  const unitY = dy / length;

  // Anchor points on node surfaces
  const x1 = sourceNode.x + unitX * (NODE_RADIUS + 1);
  const y1 = sourceNode.y + unitY * (NODE_RADIUS + 1);
  const x2 = destinationNode.x - unitX * (NODE_RADIUS + 10);
  const y2 = destinationNode.y - unitY * (NODE_RADIUS + 10);

  // Default elbow: horizontal-then-vertical midpoint
  const elbowX = (x1 + x2) / 2 + (bendOffset?.dx ?? 0);
  const elbowY = (y1 + y2) / 2 + (bendOffset?.dy ?? 0);

  // Straight two-segment path via elbow
  const pathData = `M${x1},${y1} L${elbowX},${elbowY} L${x2},${y2}`;

  // Label position: midpoint of second segment
  const labelX = (elbowX + x2) / 2;
  const labelY = (elbowY + y2) / 2;

  return {
    x: labelX,
    y: labelY,
    d: pathData,
    ex: elbowX,
    ey: elbowY,
    x1,
    y1,
    x2,
    y2,
    lx: labelX,
    ly: labelY,
  };
}

/**
 * Generate unique node ID
 * @returns Unique ID string (node_xxxxx format)
 */
export function generateUniqueNodeId(): string {
  return `node_${Math.random().toString(36).slice(2, 7)}`;
}

/**
 * Constrain node position to valid bounds
 * @param x - X coordinate
 * @param y - Y coordinate
 * @returns Constrained coordinates
 */
export function constrainNodePosition(
  x: number,
  y: number,
): { x: number; y: number } {
  const minCoord = NODE_RADIUS + 14;
  return {
    x: Math.max(minCoord, x),
    y: Math.max(minCoord, y),
  };
}

/**
 * Generate random position for new node
 * @returns Random position object
 */
export function generateRandomNodePosition(): { x: number; y: number } {
  const x = snapToGrid(260 + Math.random() * 280);
  const y = snapToGrid(160 + Math.random() * 200);
  return { x, y };
}
