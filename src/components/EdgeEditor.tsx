import React from "react";
import type { Edge, Node } from "../types";
import { labelStyle, inputStyle } from "../styles";
import { edgeEditorStyles } from "../styles/components/EdgeEditor";

interface EdgeEditorProps {
  edge: Edge;
  index: number;
  allNodes: Node[];
  currentNodeId: string;
  errors: string[];
  onTargetChange: (target: string) => void;
  onConditionChange: (condition: string) => void;
  onDelete: () => void;
}
export const EdgeEditor: React.FC<EdgeEditorProps> = ({
  edge,
  index,
  allNodes,
  currentNodeId,
  errors,
  onTargetChange,
  onConditionChange,
  onDelete,
}) => {
  return (
    <div style={edgeEditorStyles.container(errors.length > 0)}>
      <div style={edgeEditorStyles.header}>
        <span style={edgeEditorStyles.edgeLabel}>EDGE {index + 1}</span>
        <button
          onClick={onDelete}
          style={edgeEditorStyles.deleteButton as React.CSSProperties}
        >
          ×
        </button>
      </div>

      <label style={labelStyle}>TARGET NODE</label>
      <select
        value={edge.to}
        onChange={(e) => onTargetChange(e.target.value)}
        style={{ ...inputStyle(!edge.to), marginBottom: 6 }}
      >
        <option value="">— select target —</option>
        {allNodes
          .filter((n) => n.id !== currentNodeId)
          .map((node) => (
            <option key={node.id} value={node.id}>
              {node.label} ({node.id})
            </option>
          ))}
      </select>

      <label style={labelStyle}>CONDITION</label>
      <input
        value={edge.condition}
        onChange={(e) => onConditionChange(e.target.value)}
        placeholder="e.g. success, always"
        style={inputStyle(!edge.condition)}
      />

      {errors.map((err, i) => (
        <div key={i} style={edgeEditorStyles.errorItem}>
          {err}
        </div>
      ))}
    </div>
  );
};

EdgeEditor.displayName = "EdgeEditor";
