export interface Edge {
  to: string;
  condition: string;
}

export interface EdgeControlPoint {
  dx: number;
  dy: number;
}

export interface Node {
  id: string;
  label: string;
  description: string;
  x: number;
  y: number;
  color: string;
  isStart: boolean;
  edges: Edge[];
}

export interface RenderedEdge {
  key: string;
  fromId: string;
  toId: string;
  idx: number;
  condition: string;
  d: string;
  ex: number;
  ey: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  lx: number;
  ly: number;
  pal: ColorPalette;
}

export interface ColorPalette {
  accent: string;
  bg: string;
  text: string;
}

export interface PanState {
  x: number;
  y: number;
}

export interface EdgeDragState {
  key: string;
  startX: number;
  startY: number;
  origDx: number;
  origDy: number;
}

export interface PanStartState {
  x: number;
  y: number;
}

export type ValidationErrors = Record<string, string[]>;

export interface FlowSchema {
  name: string;
  start_node: string | null;
  nodes: SchemaNode[];
}

export interface SchemaNode {
  id: string;
  label: string;
  description: string;
  edges: SchemaEdge[];
  color?: string;
}

export interface SchemaEdge {
  to_node_id: string;
  condition: string;
}

export interface Position {
  x: number;
  y: number;
}

export interface EdgeGeometry extends Position {
  d: string;
  ex: number;
  ey: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  lx: number;
  ly: number;
}

export interface Node2DProps {
  node: Node;
  isSel: boolean;
  isHov: boolean;
  errors: string[];
  onDown: (e: React.MouseEvent<SVGGElement>, nodeId: string) => void;
  onEnter: (nodeId: string) => void;
  onLeave: () => void;
  onPortDown: (nodeId: string) => void;
}

export interface SidePanelProps {
  node: Node;
  nodes: Node[];
  errors: string[];
  onUpdate: (patch: Partial<Node>) => void;
  onDelete: () => void;
  onSetStart: () => void;
  onAddEdge: () => void;
  onUpdEdge: (idx: number, patch: Partial<Edge>) => void;
  onDelEdge: (idx: number) => void;
  onConnect: () => void;
}

export interface EdgeProps {
  edge: RenderedEdge;
  isSel: boolean;
  isDraggingThis: boolean;
  hasCustomBend: boolean;
  onCPDown: (e: React.MouseEvent<SVGGElement>, key: string) => void;
  onCPDblClick: (e: React.MouseEvent<SVGGElement>, key: string) => void;
}

export interface NodeTooltipProps {
  node: Node;
  errors: string[];
  position: {
    left: number;
    top: number;
  };
  svgWidth: number;
}
