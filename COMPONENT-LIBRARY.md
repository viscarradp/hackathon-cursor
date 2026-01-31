# Component Library — Parser Input Reference

This document describes **every component (node type) and relationship (edge type)** that the JSON-to-Terraform parser currently supports. It is intended for agents or developers building the **frontend drag-and-drop interface**: use it to know which node types exist, which properties each accepts, and how to connect them with edges so the generated JSON is valid and produces the expected Terraform.

---

## 1. Document structure

The diagram is a single JSON object with three top-level keys:

| Key        | Type     | Description |
|-----------|----------|-------------|
| `metadata` | object   | Diagram-level info (version, name, description, environment). |
| `nodes`    | array    | List of resource nodes (VPC, subnet, EC2, Lambda, etc.). |
| `edges`    | array    | List of directed relationships between nodes (e.g. "VPC contains subnet"). |

### 1.1 Metadata (required)

```json
{
  "metadata": {
    "version": "1.0",
    "name": "my-infrastructure",
    "description": "Optional description",
    "environment": "production"
  }
}
```

- **`version`** (required): e.g. `"1.0"`.
- **`name`**, **`description`**, **`environment`**: optional strings; used in generated Terraform (e.g. variables, tags).

### 1.2 Node (common shape)

Every node in `nodes` has this shape:

```json
{
  "id": "unique-node-id",
  "type": "resource_type",
  "label": "Display name",
  "position": { "x": 100, "y": 200 },
  "properties": { }
}
```

- **`id`** (required): Unique string in the diagram; used in `edges` as `source` / `target`. Must be unique across all nodes.
- **`type`** (required): One of the supported component types (see below).
- **`label`** (optional): Human-readable name; often used as default for Terraform `Name` tag or resource naming.
- **`position`** (optional): `{ "x": number, "y": number }` for canvas layout; not used by the parser for Terraform.
- **`properties`** (optional): Object; keys depend on `type`. Can be `{}` if no properties are needed.

### 1.3 Edge (relationship)

Every edge in `edges` has this shape:

```json
{
  "id": "edge-id",
  "source": "source-node-id",
  "target": "target-node-id",
  "type": "contains | connects_to | depends_on",
  "properties": {}
}
```

- **`source`** (required): Node `id` that the edge comes from.
- **`target`** (required): Node `id` that the edge goes to.
- **`type`** (required): Semantics below. **`properties`** is optional and currently used only where noted.

**Edge semantics:**

| Edge type      | Meaning | Typical use |
|----------------|--------|-------------|
| **`contains`** | Parent contains child (e.g. VPC → subnet, subnet → EC2). | Sets `vpc_id`, `subnet_id`, etc. in Terraform. |
| **`connects_to`** | Resource is attached to another (e.g. security group → EC2). | Sets `vpc_security_group_ids`, etc. |
| **`depends_on`** | Creation order only; no direct Terraform reference from this edge. | Dependency resolution / ordering. |

---

## 2. Supported node types

- **vpc** — VPC (cidr_block, enable_dns_*)
- **subnet** — Subnet (cidr_block, availability_zone)
- **security_group** — Security Group (name, description, ingress, egress)
- **ec2_instance** — EC2 Instance (ami, instance_type, key_name)
- **lambda_function** — Lambda (runtime, handler, memory_size, timeout)
- **s3_bucket** — S3 Bucket (bucket, versioning, block_public_*)
- **rds_instance** — RDS Instance (engine, instance_class, allocated_storage)

## 3. Edge summary by resource

| Source node type   | Edge type     | Target node type   |
|--------------------|---------------|--------------------|
| **vpc**            | contains      | subnet             |
| **vpc**            | contains      | security_group     |
| **subnet**         | contains      | ec2_instance       |
| **security_group** | connects_to   | ec2_instance       |
| **security_group** | connects_to   | rds_instance       |

See full document for detailed properties and examples.
