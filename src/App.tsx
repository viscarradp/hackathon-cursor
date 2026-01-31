import { useCallback, useState } from 'react';
import {
  ReactFlow,
  addEdge,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  MiniMap,
  BackgroundVariant,
  Connection,
  Node,
  NodeTypes,
  OnDrop,
  OnDragOver,
  useReactFlow,
  ReactFlowProvider,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { v4 as uuid } from 'uuid';

import Sidebar from './components/Sidebar';
import PropertyPanel from './components/PropertyPanel';
import InfrastructureNode from './components/InfrastructureNode';
import { exportToDiagram, downloadJson } from './utils/exportDiagram';
import { importFromDiagram } from './utils/importDiagram';
import { DEFAULT_PROPERTIES, type NodeType, type NodeData, type Diagram } from './types';

const nodeTypes: NodeTypes = {
  infrastructure: InfrastructureNode,
};

const initialNodes: Node<NodeData>[] = [];
const initialEdges: never[] = [];

function Editor() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState<Node<NodeData> | null>(null);
  const [showProperties, setShowProperties] = useState(true);
  const { screenToFlowPosition } = useReactFlow();

  const onConnect = useCallback(
    (params: Connection) =>
      setEdges((eds) =>
        addEdge(
          { ...params, data: { type: 'connects_to' as const } },
          eds
        )
      ),
    [setEdges]
  );

  const onDragOver: OnDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop: OnDrop = useCallback(
    (event) => {
      event.preventDefault();
      const type = event.dataTransfer.getData(
        'application/reactflow'
      ) as NodeType;
      if (!type) return;

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode: Node<NodeData> = {
        id: uuid(),
        type: 'infrastructure',
        position,
        data: {
          label: type.replace('_', ' '),
          type,
          properties: { ...DEFAULT_PROPERTIES[type] },
        },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [setNodes, screenToFlowPosition]
  );

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node<NodeData>) => {
    setSelectedNode(node);
  }, []);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, []);

  const onUpdateNode = useCallback(
    (nodeId: string, data: Partial<NodeData>) => {
      setNodes((nds) =>
        nds.map((node) =>
          node.id === nodeId ? { ...node, data: { ...node.data, ...data } } : node
        )
      );
      if (selectedNode?.id === nodeId) {
        setSelectedNode((prev) =>
          prev ? { ...prev, data: { ...prev.data, ...data } } : null
        );
      }
    },
    [setNodes, selectedNode]
  );

  const handleExport = useCallback(() => {
    const diagram = exportToDiagram(nodes, edges);
    downloadJson(diagram);
  }, [nodes, edges]);

  const handleImport = useCallback(() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const diagram = JSON.parse(ev.target?.result as string) as Diagram;
          const { nodes: importedNodes, edges: importedEdges } = importFromDiagram(diagram);
          setNodes(importedNodes);
          setEdges(importedEdges);
        } catch (err) {
          console.error('Error importing diagram:', err);
          alert('Error al importar el diagrama. Verifica que sea un JSON válido.');
        }
      };
      reader.readAsText(file);
    };
    input.click();
  }, [setNodes, setEdges]);

  return (
    <div className="flex h-screen w-screen bg-canvas">
      <Sidebar onDragStart={() => {}} />
      <div className="flex-1 flex flex-col">
        <header className="h-14 border-b border-canvas-border flex items-center justify-between px-4 bg-canvas-light">
          <h1 className="font-display font-bold text-xl text-amber-400">
            Cloud Infrastructure Editor
          </h1>
          <div className="flex gap-2">
            <button
              onClick={handleImport}
              className="
                px-4 py-2 rounded-lg font-medium text-sm
                bg-canvas-light border border-canvas-border
                text-slate-200 hover:bg-canvas-border/50 transition-colors
              "
            >
              Importar JSON
            </button>
            <button
              onClick={handleExport}
              className="
                px-4 py-2 rounded-lg font-medium text-sm
                bg-amber-500 text-canvas-dark
                hover:bg-amber-400 transition-colors
              "
            >
              Exportar JSON
            </button>
          </div>
        </header>
        <div className="flex-1 relative">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onDrop={onDrop}
            onDragOver={onDragOver}
            onNodeClick={onNodeClick}
            onPaneClick={onPaneClick}
            nodeTypes={nodeTypes}
            fitView
            className="bg-canvas"
          >
            <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#2d3748" />
            <Controls className="!bg-transparent" />
            <MiniMap
              nodeColor={(node) => {
                const colors: Record<string, string> = {
                  vpc: '#f59e0b',
                  subnet: '#3b82f6',
                  security_group: '#10b981',
                  ec2_instance: '#f97316',
                  lambda_function: '#eab308',
                  s3_bucket: '#06b6d4',
                  rds_instance: '#a855f7',
                };
                return colors[(node.data as NodeData).type] || '#6b7280';
              }}
            />
          </ReactFlow>
        </div>
      </div>
      {showProperties && (
        <PropertyPanel
          selectedNode={selectedNode}
          onUpdateNode={onUpdateNode}
          onClose={() => setShowProperties(false)}
        />
      )}
      {!showProperties && selectedNode && (
        <button
          onClick={() => setShowProperties(true)}
          className="
            fixed right-4 top-20 z-10
            px-3 py-2 rounded-lg
            bg-canvas-light border border-canvas-border
            text-slate-400 hover:text-slate-200
          "
        >
          Propiedades
        </button>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ReactFlowProvider>
      <Editor />
    </ReactFlowProvider>
  );
}
