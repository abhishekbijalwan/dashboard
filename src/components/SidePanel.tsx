import React, { useState } from "react";
import type { SidePanelProps } from "../types";
import { getPaletteForNode, generateNodeIcon } from "../utils/colors";
import { inputStyle, smallButtonStyle } from "../styles";
import { COLOR_ERROR } from "../constants";
import { sidePanelStyles } from "../styles/components/SidePanel";
import { nodeAvatarStyle, nodeIconStyle } from "../styles/components/SidePanel";
import { FormField } from "./FormField";
import { EdgeEditor } from "./EdgeEditor";

export const SidePanel: React.FC<SidePanelProps> = ({
  node,
  nodes,
  errors,
  onUpdate,
  onDelete,
  onSetStart,
  onAddEdge,
  onUpdEdge,
  onDelEdge,
  onConnect,
}) => {
  const [editingId, setEditingId] = useState<string>(node.id);

  const palette = getPaletteForNode(node.color, node.isStart);
  const idError = errors.find(
    (e) => e.toLowerCase().includes("id") && !e.includes("⚡"),
  );
  const descError = errors.find((e) => e.toLowerCase().includes("description"));

  return (
    <div style={sidePanelStyles.scrollContent}>
      <div style={sidePanelStyles.header}>
        <div style={nodeAvatarStyle(palette)}>
          <span style={nodeIconStyle(palette)}>
            {generateNodeIcon(node.label)}
          </span>
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={sidePanelStyles.nodeName}>{node.label}</div>
          <div style={sidePanelStyles.nodeId}>{node.id}</div>
        </div>

        <button onClick={onDelete} style={sidePanelStyles.deleteButton}>
          Delete
        </button>
      </div>

      <div style={{ padding: "14px" }}>
        <FormField label="NODE ID" error={idError}>
          <input
            value={editingId}
            onChange={(e) => setEditingId(e.target.value)}
            onBlur={() => {
              if (editingId !== node.id) {
                onUpdate({ id: editingId });
              }
            }}
            style={inputStyle(!!idError)}
          />
        </FormField>

        <FormField label="LABEL">
          <input
            value={node.label}
            onChange={(e) => onUpdate({ label: e.target.value })}
            style={inputStyle(false)}
          />
        </FormField>

        <FormField label="DESCRIPTION" error={descError}>
          <textarea
            value={node.description}
            onChange={(e) => onUpdate({ description: e.target.value })}
            rows={3}
            style={{ ...inputStyle(!!descError), resize: "vertical" }}
          />
        </FormField>

        <div style={sidePanelStyles.actionButtons}>
          {!node.isStart ? (
            <button
              onClick={onSetStart}
              style={smallButtonStyle(
                palette.accent + "18",
                palette.accent,
                palette.accent + "40",
              )}
            >
              ◉ Set Start
            </button>
          ) : (
            <span style={sidePanelStyles.startNodeBadge}>✓ Start Node</span>
          )}
          <button
            onClick={onConnect}
            style={smallButtonStyle(
              "rgba(52,211,153,0.1)",
              "#34d399",
              "rgba(52,211,153,0.3)",
            )}
          >
            ⊕ Draw Edge
          </button>
        </div>

        <div style={sidePanelStyles.edgesSection}>
          <div style={sidePanelStyles.edgesSectionHeader}>
            <span style={sidePanelStyles.edgesSectionTitle}>
              OUTGOING EDGES
            </span>
            <button
              onClick={onAddEdge}
              style={smallButtonStyle(
                palette.accent + "18",
                palette.accent,
                palette.accent + "30",
              )}
            >
              + Add
            </button>
          </div>

          {node.edges.map((edge, i) => {
            const edgeErrors = errors.filter((e) =>
              e.includes(`Edge ${i + 1}`),
            );
            return (
              <EdgeEditor
                key={i}
                edge={edge}
                index={i}
                allNodes={nodes}
                currentNodeId={node.id}
                errors={edgeErrors}
                onTargetChange={(to) => onUpdEdge(i, { to })}
                onConditionChange={(condition) => onUpdEdge(i, { condition })}
                onDelete={() => onDelEdge(i)}
              />
            );
          })}

          {!node.edges.length && (
            <div style={sidePanelStyles.emptyEdgesState}>No outgoing edges</div>
          )}
        </div>

        {errors.length > 0 && (
          <div style={sidePanelStyles.errorsSection}>
            {errors.map((error, i) => (
              <div key={i} style={{ fontSize: 10, color: COLOR_ERROR }}>
                • {error}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

SidePanel.displayName = "SidePanel";
