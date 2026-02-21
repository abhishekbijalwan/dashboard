/**
 * @fileoverview Schema conversion and import/export utilities
 */

import type { Node, FlowSchema } from "../types";
import { generateNodeColor, resetColorIndex } from "./colors";
import { snapToGrid, generateRandomNodePosition } from "./geometry";

/**
 * Convert internal node structure to exportable schema format
 * @param nodes - Internal node array
 * @returns Export-ready schema object
 */
export function convertNodesToSchema(nodes: Node[]): FlowSchema {
  const startNode = nodes.find((n) => n.isStart);

  return {
    name: "flow",
    start_node: startNode?.id ?? null,
    nodes: nodes.map((node) => ({
      id: node.id,
      label: node.label,
      description: node.description,
      edges: node.edges.map((edge) => ({
        to_node_id: edge.to,
        condition: edge.condition,
      })),
    })),
  };
}

/**
 * Convert schema format to internal node structure
 * Validates schema structure and fills in defaults
 *
 * @param data - Schema object to import
 * @returns Array of internal nodes
 * @throws Error if schema is invalid
 */
export function convertSchemaToNodes(data: unknown): Node[] {
  // Type guard and validation
  if (!data || typeof data !== "object") {
    throw new Error("Schema must be an object");
  }

  const schemaData = data as Record<string, unknown>;

  if (!Array.isArray(schemaData.nodes)) {
    throw new Error("Missing nodes array in schema");
  }

  // Reset color generator for consistent imports
  resetColorIndex();

  return schemaData.nodes.map((node: unknown) => {
    const nodeData = node as Record<string, unknown>;
    const nodeId = nodeData.id as string;
    const isStartNode = nodeId === schemaData.start_node;

    if (!nodeId) {
      throw new Error("Node must have an id");
    }

    const edges = Array.isArray(nodeData.edges)
      ? (nodeData.edges as Record<string, unknown>[]).map((edge) => ({
          to: (edge.to_node_id as string) || "",
          condition: (edge.condition as string) || "",
        }))
      : [];

    const { x, y } = generateRandomNodePosition();

    return {
      id: nodeId,
      label: (nodeData.label as string) || nodeId,
      description: (nodeData.description as string) || "",
      x: snapToGrid(x),
      y: snapToGrid(y),
      color: (nodeData.color as string) || generateNodeColor(),
      isStart: isStartNode,
      edges,
    };
  });
}

/**
 * Validate schema structure without throwing
 * @param data - Data to validate
 * @returns Validation result with error message if invalid
 */
export function validateSchema(data: unknown): {
  valid: boolean;
  error?: string;
} {
  if (!data || typeof data !== "object") {
    return { valid: false, error: "Schema must be an object" };
  }

  const schemaData = data as Record<string, unknown>;

  if (!Array.isArray(schemaData.nodes)) {
    return { valid: false, error: "Missing nodes array" };
  }

  if (schemaData.nodes.length === 0) {
    return { valid: false, error: "Schema must have at least one node" };
  }

  return { valid: true };
}
