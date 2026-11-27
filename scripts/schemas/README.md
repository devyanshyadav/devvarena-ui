# Registry schemas

These JSON schemas were downloaded from the official shadcn endpoints on 2026-10-26:

- https://ui.shadcn.com/schema/registry.json
- https://ui.shadcn.com/schema/registry-item.json

Each copy adds an `$id` matching its source URL so Ajv can resolve references locally. Keeping the schemas in the repository makes validation reproducible and removes network access from normal builds. Update both files together when adopting registry schema changes.
