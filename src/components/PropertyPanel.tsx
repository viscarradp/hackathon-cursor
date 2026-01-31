import { useCallback } from 'react';
import { Node } from '@xyflow/react';
import { NodeData, DEFAULT_PROPERTIES, type NodeType } from '../types';

interface PropertyPanelProps {
  selectedNode: Node<NodeData> | null;
  onUpdateNode: (nodeId: string, data: Partial<NodeData>) => void;
  onClose: () => void;
}

export default function PropertyPanel({
  selectedNode,
  onUpdateNode,
  onClose,
}: PropertyPanelProps) {
  const handleLabelChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (selectedNode) {
        onUpdateNode(selectedNode.id, { label: e.target.value });
      }
    },
    [selectedNode, onUpdateNode]
  );

  if (!selectedNode) return null;

  const nodeType = selectedNode.data.type as NodeType;
  const defaultProps = DEFAULT_PROPERTIES[nodeType] || {};

  return (
    <aside className="w-80 h-full bg-canvas-light border-l border-canvas-border flex flex-col">
      <div className="p-4 border-b border-canvas-border flex justify-between items-center">
        <h2 className="font-display font-bold text-lg text-amber-400">
          Propiedades
        </h2>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-slate-200 p-1 rounded"
        >
          ✕
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">
            Etiqueta
          </label>
          <input
            type="text"
            value={selectedNode.data.label || ''}
            onChange={handleLabelChange}
            className="
              w-full px-3 py-2 rounded-lg
              bg-canvas border border-canvas-border
              text-slate-200 placeholder-slate-500
              focus:outline-none focus:border-amber-500/50
            "
            placeholder="Nombre del recurso"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">
            Tipo
          </label>
          <div className="px-3 py-2 rounded-lg bg-canvas border border-canvas-border text-slate-300 font-mono text-sm">
            {nodeType}
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-2">
            Propiedades por defecto
          </label>
          <pre className="
            p-3 rounded-lg bg-canvas border border-canvas-border
            text-xs text-slate-400 overflow-x-auto
            font-mono
          ">
            {JSON.stringify(defaultProps, null, 2)}
          </pre>
          <p className="text-xs text-slate-500 mt-2">
            Edita el JSON exportado para personalizar propiedades.
          </p>
        </div>
      </div>
    </aside>
  );
}
