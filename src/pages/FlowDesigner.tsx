import React, { useRef, useCallback } from "react";
import type { Node, Position } from "../types";
import { Header, Canvas, SidePanel, JsonView } from "../components";
import { useFlowState, useKeyboardShortcuts } from "../hooks";
import { SEED_NODES } from "../data/seedNodes";
import { generateNodeColor, resetColorIndex } from "../utils/colors";
import {
  generateUniqueNodeId,
  snapToGrid,
  generateRandomNodePosition,
  constrainNodePosition,
} from "../utils/geometry";
import { convertSchemaToNodes, validateSchema } from "../utils/schema";
import { globalStyles } from "../styles";
import { flowDesignerStyles } from "../styles/pages/FlowDesigner";

export default function FlowDesigner() {
  const flow = useFlowState(SEED_NODES);
  const svgRef = useRef<SVGSVGElement>(null);
  const [showJson, setShowJson] = React.useState(false);
  const [showImport, setShowImport] = React.useState(false);
  const [importText, setImportText] = React.useState("");
  const [importError, setImportError] = React.useState("");
  const [copied, setCopied] = React.useState(false);
  const [svgWidth, setSvgWidth] = React.useState(900);

  React.useEffect(() => {
    const updateWidth = () => {
      if (svgRef.current) {
        setSvgWidth(svgRef.current.clientWidth);
      }
    };
    window.addEventListener("resize", updateWidth);
    updateWidth();
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  useKeyboardShortcuts({
    onEscape: () => {
      flow.setConnecting(null);
      flow.setSelected(null);
      flow.setSelectedEdge(null);
    },
    onDelete: () => {
      if (flow.selectedEdge) {
        // Find the edge and delete
        const edgeObj = flow.selectedEdgeObj;
        if (edgeObj) {
          const nodeId = edgeObj.fromId;
          const edgeIdx = edgeObj.idx;
          flow.deleteEdge(nodeId, edgeIdx);
          flow.setSelectedEdge(null);
        }
      } else if (flow.selected) {
        flow.deleteNode(flow.selected);
      }
    },
  });

  const getSvgPosition = useCallback(
    (e: React.MouseEvent<SVGSVGElement>): Position => {
      const rect = svgRef.current!.getBoundingClientRect();
      return {
        x: e.clientX - rect.left - flow.pan.x,
        y: e.clientY - rect.top - flow.pan.y,
      };
    },
    [flow.pan],
  );

  const handleSvgDown = useCallback(
    (e: React.MouseEvent<SVGSVGElement>) => {
      if (
        e.target === svgRef.current ||
        (e.target as SVGElement).tagName === "rect"
      ) {
        if (flow.connecting) {
          flow.setConnecting(null);
          return;
        }
        flow.setSelected(null);
        flow.setSelectedEdge(null);
        flow.setPanStart({
          x: e.clientX - flow.pan.x,
          y: e.clientY - flow.pan.y,
        });
      }
    },
    [flow],
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<SVGSVGElement>) => {
      if (flow.dragging) {
        const pos = getSvgPosition(e);
        const { x, y } = constrainNodePosition(
          snapToGrid(pos.x),
          snapToGrid(pos.y),
        );
        flow.setNodes((ns) =>
          ns.map((n) => (n.id === flow.dragging ? { ...n, x, y } : n)),
        );
      }

      if (flow.draggingEdge) {
        const pos = getSvgPosition(e);
        const dx = pos.x - flow.draggingEdge.startX;
        const dy = pos.y - flow.draggingEdge.startY;
        flow.updateEdgeControlPoint(flow.draggingEdge.key, {
          dx: (flow.draggingEdge.origDx ?? 0) + dx,
          dy: (flow.draggingEdge.origDy ?? 0) + dy,
        });
      }

      if (flow.panStart) {
        flow.setPan({
          x: e.clientX - flow.panStart.x,
          y: e.clientY - flow.panStart.y,
        });
      }
    },
    [flow, getSvgPosition],
  );

  const handleMouseUp = () => {
    flow.setDragging(null);
    flow.setDraggingEdge(null);
    flow.setPanStart(null);
  };

  const handleNodeDown = useCallback(
    (e: React.MouseEvent<SVGGElement>, id: string) => {
      e.stopPropagation();
      if (flow.connecting) {
        if (flow.connecting !== id) {
          flow.setNodes((ns) =>
            ns.map((n) =>
              n.id === flow.connecting && !n.edges.some((ed) => ed.to === id)
                ? {
                    ...n,
                    edges: [...n.edges, { to: id, condition: "transition" }],
                  }
                : n,
            ),
          );
        }
        flow.setConnecting(null);
        return;
      }
      flow.setSelected(id);
      flow.setSelectedEdge(null);
      flow.setDragging(id);
    },
    [flow],
  );

  const handleEdgeCPDown = useCallback(
    (e: React.MouseEvent<SVGGElement>, key: string) => {
      e.stopPropagation();
      const pos = getSvgPosition(
        e as unknown as React.MouseEvent<SVGSVGElement>,
      );
      const current = flow.edgeControlPoints[key] ?? { dx: 0, dy: 0 };
      flow.setDraggingEdge({
        key,
        startX: pos.x,
        startY: pos.y,
        origDx: current.dx,
        origDy: current.dy,
      });
      flow.setSelected(null);
      flow.setSelectedEdge(key);
    },
    [getSvgPosition, flow],
  );

  const handleEdgeCPDblClick = useCallback(
    (e: React.MouseEvent<SVGGElement>, key: string) => {
      e.stopPropagation();
      flow.resetEdgeControlPoint(key);
    },
    [flow],
  );

  const handleAddNode = () => {
    const newNode: Node = {
      id: generateUniqueNodeId(),
      label: "New Node",
      description: "",
      color: generateNodeColor(),
      ...generateRandomNodePosition(),
      isStart: false,
      edges: [],
    };
    flow.addNode(newNode);
  };

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(flow.schema, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadJson = () => {
    const element = document.createElement("a");
    element.href = URL.createObjectURL(
      new Blob([JSON.stringify(flow.schema, null, 2)], {
        type: "application/json",
      }),
    );
    element.download = "flow.json";
    element.click();
  };

  const handleImportJson = () => {
    try {
      const data = JSON.parse(importText);
      const validation = validateSchema(data);
      if (!validation.valid) {
        setImportError(validation.error || "Invalid schema");
        return;
      }
      resetColorIndex();
      const importedNodes = convertSchemaToNodes(data);
      flow.setNodes(importedNodes);
      setImportText("");
      setImportError("");
      setShowImport(false);
    } catch (err) {
      setImportError(err instanceof Error ? err.message : "Parse error");
    }
  };

  const globalError = flow.errors["__g"]?.[0];

  return (
    <div style={flowDesignerStyles.root}>
      <style>{globalStyles}</style>

      <Header
        nodeCount={flow.nodes.length}
        edgeCount={flow.allEdges.length}
        globalError={globalError}
        onImportToggle={() => setShowImport(!showImport)}
        onCopyJson={handleCopyJson}
        onDownloadJson={handleDownloadJson}
        onJsonToggle={setShowJson}
        isJsonActive={showJson}
        onAddNode={handleAddNode}
        isCopied={copied}
      />

      {showImport && (
        <div style={flowDesignerStyles.importPanel}>
          <textarea
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            rows={4}
            placeholder="Paste flow JSON here…"
            style={flowDesignerStyles.importTextarea}
          />
          {importError && (
            <div style={flowDesignerStyles.importError}>{importError}</div>
          )}
          <div style={flowDesignerStyles.importButtons}>
            <button
              onClick={handleImportJson}
              style={flowDesignerStyles.importButton(true)}
            >
              Import
            </button>
            <button
              onClick={() => {
                setShowImport(false);
                setImportError("");
              }}
              style={flowDesignerStyles.importButton(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div style={flowDesignerStyles.mainContent}>
        <Canvas
          nodes={flow.nodes}
          allEdges={flow.allEdges}
          selected={flow.selected}
          selectedEdge={flow.selectedEdge}
          hovered={flow.hovered}
          dragging={flow.dragging}
          draggingEdge={flow.draggingEdge}
          connecting={flow.connecting}
          pan={flow.pan}
          errors={flow.errors}
          svgWidth={svgWidth}
          onSvgDown={handleSvgDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onNodeDown={handleNodeDown}
          onNodeEnter={flow.setHovered}
          onNodeLeave={() => flow.setHovered(null)}
          onPortDown={flow.setConnecting}
          onEdgeCPDown={handleEdgeCPDown}
          onEdgeCPDblClick={handleEdgeCPDblClick}
          svgRef={svgRef as React.RefObject<SVGSVGElement>}
        />

        {(flow.selectedNode || showJson) && (
          <div style={flowDesignerStyles.rightPanel}>
            {flow.selectedNode && (
              <SidePanel
                node={flow.selectedNode}
                nodes={flow.nodes}
                errors={flow.errors[flow.selectedNode.id] || []}
                onUpdate={(patch) =>
                  flow.updateNode(flow.selectedNode!.id, patch)
                }
                onDelete={() => flow.deleteNode(flow.selectedNode!.id)}
                onSetStart={() => flow.setStartNode(flow.selectedNode!.id)}
                onAddEdge={() => flow.addEdge(flow.selectedNode!.id)}
                onUpdEdge={(i, p) =>
                  flow.updateEdge(flow.selectedNode!.id, i, p)
                }
                onDelEdge={(i) => flow.deleteEdge(flow.selectedNode!.id, i)}
                onConnect={() => flow.setConnecting(flow.selectedNode!.id)}
              />
            )}

            {showJson && (
              <div
                style={flowDesignerStyles.jsonPreviewContainer(
                  !!flow.selectedNode,
                )}
              >
                <div style={flowDesignerStyles.jsonPreviewHeader}>
                  <span style={flowDesignerStyles.jsonPreviewTitle}>
                    JSON PREVIEW
                  </span>
                  <div style={flowDesignerStyles.jsonPreviewButtons}>
                    <button
                      onClick={handleCopyJson}
                      style={flowDesignerStyles.jsonPreviewButton}
                    >
                      {copied ? "✓" : "Copy"}
                    </button>
                    <button
                      onClick={handleDownloadJson}
                      style={flowDesignerStyles.jsonPreviewButton}
                    >
                      Download
                    </button>
                  </div>
                </div>
                <div style={flowDesignerStyles.jsonPreviewContent}>
                  <JsonView data={flow.schema} />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

FlowDesigner.displayName = "FlowDesigner";
