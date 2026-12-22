---
title: Writing a card by hand
description: The Server Card format field by field, for servers without SDK support or readers who want the details.
---

# Writing a card by hand

If your SDK supports Server Cards, [use your SDK](/guide/sdk-support) instead: it builds and
serves the card for you. This page explains the format itself, for servers without SDK
support and for anyone who wants to know what the SDKs produce.

## Required fields

The smallest valid card has four fields:

```json
{
  "$schema": "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
  "name": "example-org/minimal",
  "version": "1.0.0",
  "description": "Smallest valid Server Card."
}
```

- `$schema`: the Server Card schema URL.
- `name`: a reverse-DNS `namespace/name` identifier, such as `com.example/weather`.
- `version`: the server's version.
- `description`: a short summary of the server.

This card is valid but has no connection details. Add `remotes` so clients can connect.

## Remote endpoints

Each entry in `remotes` describes one HTTP endpoint. This example from the repository uses a
URL variable, a secret header, and a list of supported protocol versions:

```json
{
  "$schema": "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
  "name": "example-org/with-remote",
  "version": "2.1.0",
  "description": "Server Card with a templated remote endpoint and headers.",
  "title": "Example Remote Server",
  "websiteUrl": "https://example.com",
  "remotes": [
    {
      "type": "streamable-http",
      "url": "https://{tenant}.example.com/mcp",
      "headers": [
        {
          "name": "Authorization",
          "description": "Bearer token for the remote endpoint.",
          "isRequired": true,
          "isSecret": true,
          "value": "Bearer {token}",
          "variables": {
            "token": {
              "description": "API token issued by Example Inc.",
              "isRequired": true,
              "isSecret": true
            }
          }
        }
      ],
      "variables": {
        "tenant": {
          "description": "Tenant subdomain.",
          "isRequired": true,
          "default": "default"
        }
      },
      "supportedProtocolVersions": ["2025-06-18", "2025-11-25"]
    }
  ]
}
```

- `type`: `streamable-http` for new servers. `sse` describes legacy servers.
- `url`: the endpoint. `{curly_braces}` placeholders are filled from `variables`.
- `headers`: headers the client sends. `isSecret` tells the client to treat the value as a
  secret, such as an API key to collect from the user.
- `variables`: inputs for URL placeholders, with descriptions and defaults.
- `supportedProtocolVersions`: MCP versions the endpoint supports.

## Optional fields

A card can also include `title`, `websiteUrl`, `repository`, `icons`, and namespaced
`_meta` metadata. A remote can include `extensionsInfo` for server-level extension
information. See the
[JSON Schema](https://raw.githubusercontent.com/modelcontextprotocol/ext-server-card/main/schema.json)
for every field.

A card does not list tools, resources, or prompts, and does not describe local installation.

## Host the card

Serve the card with the media type `application/mcp-server-card+json`. The recommended
location is the server's Streamable HTTP URL followed by `/server-card`, for example
`https://example.com/mcp/server-card`. Then add an entry for it to the domain's AI Catalog.
[Discovery and transport](/discovery) has the exact requirements, including CORS.

## Validate a card

The repository includes valid and invalid examples. From a checkout, run `npm install` once,
then `npm run validate` to check them against `schema.json`. The schema is generated from
[`schema.ts`](https://github.com/modelcontextprotocol/ext-server-card/blob/main/schema.ts).
