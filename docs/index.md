---
title: Overview
description: MCP Server Cards describe a remote MCP server's identity and connection details in a static JSON document, so clients can discover a server through an AI Catalog and connect to it without prior configuration.
---

# Overview

MCP Server Cards is an official extension to the Model Context Protocol. A Server Card is a
static JSON document that describes one remote MCP server: its identity and how to connect to
it. Clients find cards through [AI Catalogs](https://github.com/Agent-Card/ai-catalog), which
domains can publish at a well-known URL.

**Media type:** `application/mcp-server-card+json`

## Why Server Cards?

Without discovery, a client needs a remote server's endpoint URL and connection settings ahead
of time. Server Cards make that information discoverable:

- **Connect from a domain name.** A client that knows only `example.com` can fetch
  `/.well-known/ai-catalog.json`, find the servers that domain offers, and read their cards.
- **Know what a connection needs before connecting.** A card lists each endpoint's transport,
  required headers, URL variables, and supported protocol versions, so a client can collect
  inputs such as API keys up front.
- **Index remote servers.** Registries and crawlers can read cards to list servers with their
  name, description, icons, and endpoints.

## How discovery works

```mermaid
flowchart TD
    A[Client] --> B["GET AI Catalog<br/>/.well-known/ai-catalog.json"]
    B --> C[Catalog entry]
    C --> D["Server Card<br/>(by URL or inline)"]
    D --> E["Transport +<br/>endpoint URL"]
    D --> F["Headers + variables<br/>(user inputs, secrets)"]
    D --> G["Protocol versions"]
    E --> H[Connect over MCP]
    F --> H
    G --> H
    H --> I["server/discover:<br/>capabilities"]
```

- **AI Catalog**: lists a domain's AI artifacts. Each MCP entry gives a Server Card's URL or
  includes the card inline.
- **Server Card**: describes one server. By default a server can host its card at
  `<streamable-http-url>/server-card`, but any URL the catalog points to works.
- **Live connection**: capabilities, tools, resources, and prompts come from the server after
  connecting, starting with `server/discover`.

See [How discovery works](/guide/overview) for a walkthrough, or the
[discovery specification](/discovery) for the exact client procedure.

## A minimal card

```json
{
  "$schema": "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
  "name": "com.example/weather",
  "version": "1.0.0",
  "description": "Weather forecasts for any city.",
  "remotes": [
    {
      "type": "streamable-http",
      "url": "https://example.com/mcp"
    }
  ]
}
```

Most servers will get a card from their SDK: see [Use your SDK](/guide/sdk-support). To write
one yourself, see [Writing a card by hand](/deep-dive/writing-a-card).

## What a card does not cover

- **Tools, resources, and prompts.** Clients list these from the server after connecting. A
  card is not a substitute for the live protocol.
- **Local installation.** Packages, commands, and environment variables for locally installed
  servers belong in the [MCP Registry](https://github.com/modelcontextprotocol/registry)
  `server.json` format.
- **Security decisions.** Card contents are advisory. Clients check them against the live
  connection and prefer the server's own values where they differ.

## Learn more

- [Discovery and transport](/discovery): the specification for catalogs, card locations, and
  client behavior.
- [SEP-2127: MCP Server Cards](https://modelcontextprotocol.io/seps/2127-mcp-server-cards):
  the proposal behind this extension.
- [Schema and references](/reference/): the JSON Schema and its TypeScript source.
- [Use your SDK](/guide/sdk-support): build and serve a card with the official SDKs
  (experimental).
- [Consume Server Cards](/guide/clients): fetch, discover, and trust cards in clients and
  agent harnesses.
- [Writing a card by hand](/deep-dive/writing-a-card): the card format field by field.
