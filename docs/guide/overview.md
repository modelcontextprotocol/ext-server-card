---
title: How discovery works
description: A walkthrough of how an MCP client goes from a domain name to a connected server using an AI Catalog and a Server Card.
---

# How discovery works

Discovery uses two documents with different jobs:

- An [**AI Catalog**](https://github.com/Agent-Card/ai-catalog) lists the AI artifacts a
  domain offers. It is published once per domain.
- A **Server Card** describes one remote MCP server. Each server has its own card.

This page follows a client from the domain `example.com` to a connected server.

## 1. Fetch the catalog

The client requests the domain's catalog from its well-known URL:

```http
GET https://example.com/.well-known/ai-catalog.json
```

A catalog can also be served from another URL. The well-known URL is the standard place to
look when the client knows only the domain.

## 2. Find MCP entries

The client keeps entries whose `type` is `application/mcp-server-card+json`:

```json
{
  "specVersion": "0.9",
  "entries": [
    {
      "identifier": "urn:air:example.com:mcp:weather",
      "type": "application/mcp-server-card+json",
      "url": "https://example.com/mcp/server-card"
    }
  ]
}
```

`specVersion` is `"0.9"` because AI Catalog v0.9 is a release candidate for v1.0. The value
changes to `"1.0"` when the final specification is published.

An entry either gives the card's `url`, as here, or includes the card inline as `data`.

## 3. Fetch the card

For a `url` entry, the client fetches the card and asks for the Server Card media type:

```http
GET https://example.com/mcp/server-card
Accept: application/mcp-server-card+json
```

The default location for a card is the server's Streamable HTTP URL followed by
`/server-card`. Any URL the catalog points to works.

## 4. Prepare the connection

The card's `remotes` list tells the client, for each endpoint:

- the transport type and endpoint URL
- the headers and URL variables it needs, including secrets such as API keys to collect from
  the user
- the protocol versions it supports

## 5. Connect

The client connects over MCP. Capabilities, tools, resources, and prompts come from the server
itself, starting with `server/discover`. Card contents are advisory: where the card and
the live server disagree, the client prefers what the server reports.

## Next steps

- [Use your SDK](/guide/sdk-support) to publish a card for your own server, or
  [write one by hand](/deep-dive/writing-a-card).
- Read the [discovery specification](/discovery) for the exact requirements.
