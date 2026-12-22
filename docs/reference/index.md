---
title: Schema and references
description: The Server Card JSON Schema, its TypeScript source, and the proposal and specification documents behind the extension.
---

# Schema and references

- [Discovery and transport](/discovery): the specification for AI Catalog entries, card
  locations, and client behavior.
- [JSON Schema](https://raw.githubusercontent.com/modelcontextprotocol/ext-server-card/main/schema.json):
  the generated schema for Server Card documents.
- [Schema source](https://github.com/modelcontextprotocol/ext-server-card/blob/main/schema.ts):
  the TypeScript definition the JSON Schema is generated from.
- [Examples](https://github.com/modelcontextprotocol/ext-server-card/tree/main/examples/ServerCard):
  valid and invalid cards used to test the schema.
- [SEP-2127: MCP Server Cards](https://modelcontextprotocol.io/seps/2127-mcp-server-cards):
  the proposal behind this extension.
- [AI Catalog](https://github.com/Agent-Card/ai-catalog): the catalog format clients use to
  find Server Cards.
- [MCP specification](https://modelcontextprotocol.io/specification): the core protocol.

Documents that use the schema set `$schema` to
`https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json`.
