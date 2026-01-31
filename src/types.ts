// Schema compatible with AGENTS.md JSON format

export interface Position {
  x: number;
  y: number;
}

export interface DiagramMetadata {
  version: string;
  name: string;
  description?: string;
  environment?: string;
}

export interface DiagramNode {
  id: string;
  type: string;
  label: string;
  position: Position;
  properties: Record<string, unknown>;
}

export interface DiagramEdge {
  id: string;
  source: string;
  target: string;
  type: 'contains' | 'connects_to' | 'depends_on';
  properties?: Record<string, unknown>;
}

export interface Diagram {
  metadata: DiagramMetadata;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

// AWS Resource types supported by the parser
export const NODE_TYPES = [
  'vpc',
  'subnet',
  'security_group',
  'ec2_instance',
  'lambda_function',
  's3_bucket',
  'rds_instance',
] as const;

export type NodeType = (typeof NODE_TYPES)[number];

export interface NodeData {
  label: string;
  type: NodeType;
  properties?: Record<string, unknown>;
}

// Default properties per resource type
export const DEFAULT_PROPERTIES: Record<NodeType, Record<string, unknown>> = {
  vpc: {
    cidr_block: '10.0.0.0/16',
    enable_dns_hostnames: true,
    enable_dns_support: true,
  },
  subnet: {
    cidr_block: '10.0.1.0/24',
    availability_zone: 'us-east-1a',
  },
  security_group: {
    description: 'Security group',
    ingress: [],
    egress: [],
  },
  ec2_instance: {
    instance_type: 't3.micro',
    ami: 'ami-0c55b159cbfafe1f0',
    key_name: 'my-key',
    tags: { Name: 'WebServer', Environment: 'production' },
  },
  lambda_function: {
    runtime: 'python3.9',
    handler: 'index.handler',
    memory_size: 256,
    timeout: 60,
    environment_variables: { STAGE: 'prod' },
  },
  s3_bucket: {
    bucket: 'my-bucket',
    tags: { Name: 'MyBucket' },
  },
  rds_instance: {
    instance_class: 'db.t3.micro',
    engine: 'postgres',
    engine_version: '15',
    allocated_storage: 20,
  },
};

// Display labels for UI
export const NODE_LABELS: Record<NodeType, string> = {
  vpc: 'VPC',
  subnet: 'Subnet',
  security_group: 'Security Group',
  ec2_instance: 'EC2 Instance',
  lambda_function: 'Lambda',
  s3_bucket: 'S3 Bucket',
  rds_instance: 'RDS Instance',
};

export const NODE_ICONS: Record<NodeType, string> = {
  vpc: '🌐',
  subnet: '📦',
  security_group: '🛡️',
  ec2_instance: '🖥️',
  lambda_function: 'λ',
  s3_bucket: '🪣',
  rds_instance: '🗄️',
};
