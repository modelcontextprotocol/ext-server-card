---
title: Consume Server Cards
description: How MCP clients and agent harnesses can fetch Server Cards directly or discover them through an AI Catalog, and which card contents to trust.
---

# Consume Server Cards

This page is for developers of MCP clients and agent harnesses. It covers how to get a Server
Card, what to do with it, and which parts to trust. The
[discovery specification](/discovery) has the exact requirements.

## Two ways to get a card

| You know              | Do this                                                                        |
| --------------------- | ------------------------------------------------------------------------------ |
| A card URL            | Fetch it directly.                                                             |
| An MCP endpoint URL   | Try `<streamable-http-url>/server-card`, the reserved default location.        |
| Only a domain or site | Fetch `https://<domain>/.well-known/ai-catalog.json` and read its MCP entries. |

### Direct consumption

When a user, configuration file, or registry gives you a card URL, fetch it with the Server
Card media type:

```http
GET https://example.com/mcp/server-card
Accept: application/mcp-server-card+json
```

If you have an MCP endpoint URL but no card URL, you can try the reserved location: the
endpoint URL followed by `/server-card`. Hosting a card there is optional, so a `404` means only
that there is no card at that location. The server may host its card elsewhere or not publish
one.

### Domain discovery

When an agent encounters a domain, for example a site the user is browsing or a link in a
conversation, it can look for an AI Catalog:

1. Fetch `https://<domain>/.well-known/ai-catalog.json`.
2. Keep entries whose `type` is `application/mcp-server-card+json`.
3. For an entry with `url`, fetch the card from that URL. For an entry with `data`, use the
   inline card.

A domain can list several servers, so show the user the choices rather than connecting to all
of them. [How discovery works](/guide/overview) walks through each step.

## Use the card

Each entry in the card's `remotes` gives what you need before connecting:

- **`type` and `url`:** the transport and endpoint. Substitute any `{variables}` in the URL.
- **`headers` and `variables`:** inputs to collect, such as API keys. Ask the user for values
  marked secret and store them as you would other credentials.
- **`supportedProtocolVersions`:** lets you pick a compatible version before connecting.

Then connect over MCP. Capabilities, tools, resources, and prompts come from the server,
starting with `server/discover`. A card does not list them.

## What to trust

Cards are read before you connect and can be out of date or wrong. Treat them as hints:

- **Prefer the live server.** Where the card and the server disagree, for example on name,
  version, or protocol versions, use what the server reports.
- **Don't base security or access decisions on the card.** The live connection is the source
  of truth for those.
- **Use `extensionsInfo` for security decisions only from a same-origin HTTPS fetch.** Extension
  information such as verification keys counts only when the card was fetched over HTTPS from
  the same origin as that remote's `url`, without a redirect to another origin. Ignore it in
  cards hosted on another origin or embedded inline in a catalog.
- **Don't infer extension support from a card.** Extension support is negotiated in
  `server/discover`. An `extensionsInfo` entry does not mean the server supports that extension.
- **Require HTTPS.** Hosted cards must be served over HTTPS in production. Plain HTTP is for
  local development only.

## Cache and revalidate

Catalogs and cards change rarely. Respect `Cache-Control`, and when a response includes an
`ETag`, send it back as `If-None-Match` on the next request. A `304 Not Modified` response means
your copy is still current. Avoid polling. See [Caching](/discovery#caching) in the
specification.

## When nothing is found

Discovery is optional for servers, so plan for it to come up empty:

- No catalog at the well-known URL, or no MCP entries in it: discovery is not available for
  that domain.
- No card at `<streamable-http-url>/server-card`: the server may still work. Connect to the
  endpoint as usual and learn about it through `server/discover`.
- In either case, fall back to whatever the user or configuration provides, such as a manually
  entered endpoint URL.

A missing or invalid card is not a reason to treat a server as broken.

## SDK support

Client helpers in the official SDKs are in progress. See [Use your SDK](/guide/sdk-support) for
their status.
