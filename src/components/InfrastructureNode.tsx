import { memo } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { NODE_ICONS, type NodeType } from '../types';

interface NodeData {
  label: string;
  type: NodeType;
}

const nodeStyles: Record<NodeType, string> = {
  vpc: 'border-amber-500/60 bg-amber-950/30',
  subnet: 'border-blue-500/60 bg-blue-950/30',
  security_group: 'border-emerald-500/60 bg-emerald-950/30',
  ec2_instance: 'border-orange-500/60 bg-orange-950/30',
  lambda_function: 'border-yellow-500/60 bg-yellow-950/30',
  s3_bucket: 'border-cyan-500/60 bg-cyan-950/30',
  rds_instance: 'border-purple-500/60 bg-purple-950/30',
};

function InfrastructureNode({ data, selected }: NodeProps<NodeData>) {
  const nodeType = data.type as NodeType;
  const style = nodeStyles[nodeType] || 'border-gray-500/60 bg-gray-950/30';
  const icon = NODE_ICONS[nodeType] || '☁️';

  return (
    <div
      className={`
        px-4 py-3 rounded-lg border-2 min-w-[140px] shadow-lg
        transition-all duration-200
        ${style}
        ${selected ? 'ring-2 ring-amber-400 ring-offset-2 ring-offset-canvas' : ''}
      `}
    >
      <Handle type="target" position={Position.Top} className="!bg-amber-500" />
      <div className="flex items-center gap-2">
        <span className="text-xl">{icon}</span>
        <div>
          <div className="font-display font-semibold text-sm text-slate-100">
            {data.label || 'Unnamed'}
          </div>
          <div className="text-xs text-slate-400 uppercase tracking-wider">
            {nodeType.replace('_', ' ')}
          </div>
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} className="!bg-amber-500" />
    </div>
  );
}

export default memo(InfrastructureNode);
