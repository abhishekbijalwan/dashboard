import { useState, useCallback, useMemo } from "react";
import type {
  Node,
  Edge,
  EdgeControlPoint,
  ValidationErrors,
  EdgeDragState,
  PanState,
  PanStartState,
  RenderedEdge,
  FlowSchema,
} from "../types";
import { validateFlow } from "../utils/validation";
import { convertNodesToSchema } from "../utils/schema";
import { calculateEdgeGeometry } from "../utils/geometry";
import { getPaletteForNode } from "../utils/colors";

export function useFlowState(initialNodes: Node[]) {
  const [connecting, setConnecting] = useState<string | null>(null);
  const [pan, setPan] = useState<PanState>({ x: 0, y: 0 });
  const [panStart, setPanStart] = useState<PanStartState | null>(null);
  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const [selected, setSelected] = useState<string | null>(null);
  const [selectedEdge, setSelectedEdge] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [dragging, setDragging] = useState<string | null>(null);
  const [draggingEdge, setDraggingEdge] = useState<EdgeDragState | null>(null);
  const [edgeControlPoints, setEdgeControlPoints] = useState<Record<string, EdgeControlPoint>>({});

  const selectedNode = nodes.find((n) => n.id === selected);
  const hoveredNode = nodes.find((n) => n.id === hovered);
  const errors: ValidationErrors = useMemo(() => validateFlow(nodes), [nodes]);
  const schema: FlowSchema = useMemo(
    () => convertNodesToSchema(nodes),
    [nodes],
  );

  const allEdges: RenderedEdge[] = useMemo(() => {
    const result: RenderedEdge[] = [];
    nodes.forEach((node) => {
      node.edges.forEach((edge, index) => {
        const destinationNode = nodes.find((d) => d.id === edge.to);
        if (!destinationNode) return;

        const key = `${node.id}-${edge.to}-${index}`;
        const geometry = calculateEdgeGeometry(
          node,
          destinationNode,
          edgeControlPoints[key],
        );

        result.push({
          key,
          fromId: node.id,
          toId: edge.to,
          idx: index,
          condition: edge.condition,
          ...geometry,
          pal: getPaletteForNode(node.color, node.isStart),
        });
      });
    });
    return result;
  }, [nodes, edgeControlPoints]);

  const selectedEdgeObj = useMemo(() => {
    if (!selectedEdge) return null;
    return allEdges.find((e) => e.key === selectedEdge) || null;
  }, [selectedEdge, allEdges]);

  const updateNode = useCallback((id: string, patch: Partial<Node>) => {
    setNodes((ns) =>
      ns.map((n) => {
        if (n.id !== id) return n;

        if (patch.id && patch.id !== id) {
          const newId = patch.id;
          setTimeout(() => {
            setNodes((ns2) =>
              ns2.map((n2) => ({
                ...n2,
                edges: n2.edges.map((e) =>
                  e.to === id ? { ...e, to: newId } : e,
                ),
              })),
            );
            setSelected(newId);
          }, 0);
        }

        return { ...n, ...patch };
      }),
    );
  }, []);

  const deleteNode = useCallback((id: string) => {
    setNodes((ns) =>
      ns
        .filter((n) => n.id !== id)
        .map((n) => ({
          ...n,
          edges: n.edges.filter((e) => e.to !== id),
        })),
    );
    setSelected(null);
  }, []);

  const addNode = useCallback((node: Node) => {
    setNodes((ns) => [...ns, node]);
    setSelected(node.id);
  }, []);

  const addEdge = useCallback((nodeId: string) => {
    setNodes((ns) =>
      ns.map((n) =>
        n.id === nodeId
          ? { ...n, edges: [...n.edges, { to: "", condition: "" }] }
          : n,
      ),
    );
  }, []);

  const updateEdge = useCallback(
    (nodeId: string, edgeIndex: number, patch: Partial<Edge>) => {
      setNodes((ns) =>
        ns.map((n) =>
          n.id === nodeId
            ? {
                ...n,
                edges: n.edges.map((e, j) =>
                  j === edgeIndex ? { ...e, ...patch } : e,
                ),
              }
            : n,
        ),
      );
    },
    [],
  );

  const deleteEdge = useCallback((nodeId: string, edgeIndex: number) => {
    setNodes((ns) =>
      ns.map((n) =>
        n.id === nodeId
          ? { ...n, edges: n.edges.filter((_, j) => j !== edgeIndex) }
          : n,
      ),
    );
  }, []);

  const setStartNode = useCallback((nodeId: string) => {
    setNodes((ns) =>
      ns.map((n) => ({
        ...n,
        isStart: n.id === nodeId,
      })),
    );
  }, []);

  const updateEdgeControlPoint = useCallback(
    (key: string, offset: EdgeControlPoint) => {
      setEdgeControlPoints((prev) => ({
        ...prev,
        [key]: offset,
      }));
    },
    [],
  );

  const resetEdgeControlPoint = useCallback((key: string) => {
    setEdgeControlPoints((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }, []);

  return {
    nodes,
    selected,
    hovered,
    dragging,
    draggingEdge,
    edgeControlPoints,
    connecting,
    pan,
    panStart,

    selectedNode,
    hoveredNode,
    selectedEdge,
    selectedEdgeObj,
    errors,
    schema,
    allEdges,

    setNodes,
    setSelected,
    setSelectedEdge,
    setHovered,
    setDragging,
    setDraggingEdge,
    setConnecting,
    setPan,
    setPanStart,

    addNode,
    updateNode,
    deleteNode,
    setStartNode,

    addEdge,
    updateEdge,
    deleteEdge,
    updateEdgeControlPoint,
    resetEdgeControlPoint,
  };
}

export type FlowState = ReturnType<typeof useFlowState>;
