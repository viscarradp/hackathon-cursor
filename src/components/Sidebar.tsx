import { useCallback } from 'react';
import { NODE_TYPES, NODE_LABELS, NODE_ICONS, type NodeType } from '../types';

interface SidebarProps {
  onDragStart: (event: React.DragEvent, nodeType: NodeType) => void;
}

export default function Sidebar({ onDragStart }: SidebarProps) {
  const handleDragStart = useCallback(
    (e: React.DragEvent, nodeType: NodeType) => {
      e.dataTransfer.setData('application/reactflow', nodeType);
      e.dataTransfer.effectAllowed = 'move';
      onDragStart(e, nodeType);
    },
    [onDragStart]
  );

  return (
    <aside className="w-64 h-full bg-canvas-light border-r border-canvas-border flex flex-col">
      <div className="p-4 border-b border-canvas-border">
        <h2 className="font-display font-bold text-lg text-amber-400">
          Cloud Resources
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Arrastra componentes al canvas
        </p>
      </div>
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {NODE_TYPES.map((type) => (
          <div
            key={type}
            draggable
            onDragStart={(e) => handleDragStart(e, type)}
            className="
              flex items-center gap-3 p-3 rounded-lg
              bg-canvas border border-canvas-border
              cursor-grab active:cursor-grabbing
              hover:border-amber-500/50 hover:bg-amber-950/20
              transition-colors duration-150
            "
          >
            <span className="text-2xl">{NODE_ICONS[type]}</span>
            <div>
              <div className="font-medium text-slate-200 text-sm">
                {NODE_LABELS[type]}
              </div>
              <div className="text-xs text-slate-500 font-mono">{type}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="p-4 border-t border-canvas-border text-xs text-slate-500">
        <p>Conecta nodos para definir relaciones (contains, connects_to, depends_on)</p>
      </div>
    </aside>
  );
}
