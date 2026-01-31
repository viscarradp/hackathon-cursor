import { Node, Edge } from '@xyflow/react';
import {
  Diagram,
  DiagramMetadata,
  DiagramNode,
  DiagramEdge,
  DEFAULT_PROPERTIES,
  type NodeType,
} from '../types';

interface NodeData {
  label: string;
  type: NodeType;
  properties?: Record<string, unknown>;
}

export function exportToDiagram(
  nodes: Node<NodeData>[],
  edges: Edge[],
  metadata?: Partial<DiagramMetadata>
): Diagram {
  const diagramNodes: DiagramNode[] = nodes.map((node) => {
    const nodeType = node.data.type as NodeType;
    const defaultProps = DEFAULT_PROPERTIES[nodeType] || {};
    const customProps = node.data.properties || {};

    return {
      id: node.id,
      type: nodeType,
      label: node.data.label || nodeType.replace('_', ' '),
      position: { x: node.position.x, y: node.position.y },
      properties: { ...defaultProps, ...customProps },
    };
  });

  const diagramEdges: DiagramEdge[] = edges.map((edge) => ({
    id: edge.id,
    source: edge.source,
    target: edge.target,
    type: (edge.data?.type as DiagramEdge['type']) || 'connects_to',
    properties: edge.data?.properties,
  }));

  return {
    metadata: {
      version: '1.0',
      name: metadata?.name || 'my-infrastructure',
      description: metadata?.description || 'Infrastructure diagram',
      environment: metadata?.environment || 'production',
    },
    nodes: diagramNodes,
    edges: diagramEdges,
  };
}

export function downloadJson(diagram: Diagram, filename = 'diagram.json') {
  const json = JSON.stringify(diagram, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
