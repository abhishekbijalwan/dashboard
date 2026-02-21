/**
 * @fileoverview Flow validation logic and error checking
 */

import type { Node, ValidationErrors } from "../types";

/**
 * Validate entire flow for errors
 * Checks for:
 * - Required fields (id, description)
 * - Valid id format
 * - Unique ids
 * - Edge integrity (target exists)
 * - At least one start node
 * - Only one start node
 * - Reachability from start node
 *
 * @param nodes - All nodes in the flow
 * @returns Map of node ids to their error messages
 */
export function validateFlow(nodes: Node[]): ValidationErrors {
  const errors: ValidationErrors = {};
  const idCounts: Record<string, number> = {};

  // Count duplicate ids
  nodes.forEach((node) => {
    idCounts[node.id] = (idCounts[node.id] || 0) + 1;
  });

  // Validate each node
  nodes.forEach((node) => {
    const nodeErrors: string[] = [];

    // Validate ID
    if (!node.id.trim()) {
      nodeErrors.push("ID is required");
    } else if (!/^[a-z0-9_]+$/i.test(node.id)) {
      nodeErrors.push("ID: letters, numbers & underscores only");
    } else if (idCounts[node.id] > 1) {
      nodeErrors.push("ID must be unique");
    }

    // Validate description
    if (!node.description?.trim()) {
      nodeErrors.push("Description is required");
    }

    // Validate edges
    node.edges.forEach((edge, index) => {
      if (!edge.to) {
        nodeErrors.push(`Edge ${index + 1}: target required`);
      } else if (!nodes.find((n) => n.id === edge.to)) {
        nodeErrors.push(`Edge ${index + 1}: target not found`);
      }

      if (!edge.condition?.trim()) {
        nodeErrors.push(`Edge ${index + 1}: condition required`);
      }
    });

    if (nodeErrors.length) {
      errors[node.id] = nodeErrors;
    }
  });

  // Validate start node
  const startNodes = nodes.filter((n) => n.isStart);
  if (!startNodes.length) {
    errors["__g"] = ["No start node set"];
  } else if (startNodes.length > 1) {
    errors["__g"] = ["Only one start node allowed"];
  }

  // Check reachability from start node
  const reachableIds = new Set<string>();
  const startNode = nodes.find((n) => n.isStart);
  if (startNode) {
    const queue = [startNode.id];
    while (queue.length) {
      const currentId = queue.shift();
      if (!currentId || reachableIds.has(currentId)) continue;
      reachableIds.add(currentId);

      const currentNode = nodes.find((n) => n.id === currentId);
      if (currentNode) {
        currentNode.edges.forEach((edge) => queue.push(edge.to));
      }
    }
  }

  // Mark unreachable nodes with warning
  nodes.forEach((node) => {
    if (!reachableIds.has(node.id) && !node.isStart) {
      if (!errors[node.id]) {
        errors[node.id] = [];
      }
      errors[node.id].push("⚡ Unreachable from start");
    }
  });

  return errors;
}

/**
 * Check if a node has validation errors (not warnings)
 * @param nodeErrors - Error array for a node
 * @returns True if node has non-warning errors
 */
export function hasValidationErrors(nodeErrors: string[]): boolean {
  return nodeErrors.some((err) => !err.includes("⚡"));
}

/**
 * Check if a node has validation warnings
 * @param nodeErrors - Error array for a node
 * @returns True if node has warning-type errors
 */
export function hasValidationWarnings(nodeErrors: string[]): boolean {
  return nodeErrors.some((err) => err.includes("⚡"));
}
