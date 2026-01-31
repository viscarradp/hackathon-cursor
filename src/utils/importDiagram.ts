import { Node, Edge } from '@xyflow/react';
import { Diagram, type NodeData } from '../types';

export function importFromDiagram(diagram: Diagram): {
  nodes: Node<NodeData>[];
  edges: Edge[];
} {
  const nodes: Node<NodeData>[] = diagram.nodes.map((node) => ({
    id: node.id,
    type: 'infrastructure',
    position: node.position,
    data: {
      label: node.label,
      type: node.type as NodeData['type'],
      properties: node.properties,
    },
  }));

  const edges: Edge[] = diagram.edges.map((edge) => ({
    id: edge.id,
    source: edge.source,
    target: edge.target,
    data: {
      type: edge.type,
      properties: edge.properties,
    },
  }));

  return { nodes, edges };
}
