# MCP Server Cards Extension

This repository contains the official [Model Context Protocol](https://modelcontextprotocol.io) Server Cards extension, based on [SEP-2127](https://modelcontextprotocol.io/seps/2127-mcp-server-cards).

A **Server Card** is a static JSON document that describes one remote MCP server: its identity and how to connect to it. Clients find Server Cards through [AI Catalogs](https://github.com/Agent-Card/ai-catalog), which a domain can publish at `/.well-known/ai-catalog.json`.

**Media type:** `application/mcp-server-card+json`

## Why Server Cards?

Without discovery, a client needs a remote server's endpoint URL and connection settings ahead of time. Server Cards make that information discoverable:

- **Connect from a domain name.** A client that knows only a domain can fetch its AI Catalog, find the MCP servers it offers, and read their cards.
- **Know what a connection needs before connecting.** A card lists each endpoint's transport, required headers, URL variables, and supported protocol versions.
- **Index remote servers.** Registries and crawlers can read cards to list servers with their name, description, icons, and endpoints.

## What a card contains

- The server's identity: `name`, `version`, `description`, and optional `title`, `icons`, `repository`, and `websiteUrl`
- Its remote endpoints (`remotes`): transport type, URL, headers, URL variables, supported protocol versions, and server-level extension information
- Optional namespaced metadata in `_meta`

A card can be hosted at any unreserved URL. `GET <streamable-http-url>/server-card` is reserved as the recommended location. See [`docs/discovery.md`](docs/discovery.md) for the discovery specification.

Cards intentionally omit tools, resources, and prompts. Clients list those from the server after connecting. Cards also omit local installation metadata; see [Relationship to the MCP Registry](#relationship-to-the-mcp-registry).

## Documentation

The [`docs/`](docs/) directory is published as a VitePress site with an overview, a discovery walkthrough, a guide to [using Server Cards from the official SDKs](docs/guide/sdk-support.md), a guide for [client and agent harness developers](docs/guide/clients.md), and a deep dive on [writing a card by hand](docs/deep-dive/writing-a-card.md). Run it locally with `npm run docs:dev`, or build and preview it with `npm run docs:build` and `npm run docs:preview`. The one-time Cloudflare Pages setup is in [`HOSTING.md`](./HOSTING.md).

## Status

Server Cards are an official MCP extension. The schema and tooling in this repository are maintained as an experimental implementation that tracks SEP-2127, with a [graduation plan](#graduation-plan) for moving the schema into the main specification. An earlier attempt to add these types directly to the core spec is in [modelcontextprotocol#2652](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2652).

## Relationship to the MCP Registry

A Server Card describes **remote connectivity only**. Metadata for locally installable servers (packages, package registries such as npm, PyPI, OCI, NuGet and MCPB, runtime hints, command-line arguments, and environment variables) lives in the [MCP Registry](https://github.com/modelcontextprotocol/registry)'s [`server.json` schema](https://github.com/modelcontextprotocol/registry/blob/main/docs/reference/server-json/generic-server-json.md), which is owned by the registry, not by this extension.

Vendors who genuinely need to attach install hints to a Server Card can use namespaced [`_meta`](https://modelcontextprotocol.io/specification/latest/basic#meta) extension metadata, which remains the card's extension point.

## Layout

```
schema.ts                    # TypeScript source of truth (single file)
schema.json                  # Generated JSON Schema 2020-12 (do not edit by hand)
scripts/
  generate-schema.ts         # Generates schema.json from schema.ts
  validate-examples.ts       # Validates examples/ against the generated schema
examples/
  ServerCard/{valid,invalid} # Example Server Card documents
docs/                        # VitePress documentation site
  discovery.md               # Discovery specification
```

The generated `schema.json` is checked into the repo so consumers can grab it without running the toolchain.

## Working on the schema

```bash
npm install
npm run generate         # regenerates schema.json from schema.ts
npm run validate         # runs all examples through ajv against schema.json
npm run check            # asserts schema.json is in sync with schema.ts and tsc passes
npm run format           # prettier write
```

When you change `schema.ts`, always run `npm run generate` and commit the updated `schema.json` in the same commit. CI runs `npm run check` and will fail if they drift.

## Schema URL conventions

The `$schema` field on every document MUST be a URL of the form:

```
https://static.modelcontextprotocol.io/schemas/v1/<name>.schema.json
```

Schema URLs are versioned by their `vN` segment. Server Card objects are open: the schema does not set `additionalProperties: false`, and vendor-specific data belongs in the namespaced `_meta` field. Once `v1` is published a breaking revision of the shape would publish a new `vN` family rather than mutating `v1` in place. The `v1` shape is still pre-release and card-only: it intentionally does not include the registry-shaped `Server` / `packages` types.

## Graduation plan

When Server Cards graduate into the main MCP specification:

1. The contents of `schema.ts` in this repo move into `schema/draft/schema.ts` of [`modelcontextprotocol/modelcontextprotocol`](https://github.com/modelcontextprotocol/modelcontextprotocol). The two `MetaObject` and `Icon` definitions inlined here at the bottom of `schema.ts` already exist in the main spec and are dropped from the migration.
2. The main spec's existing `scripts/generate-schemas.ts` regenerates `schema/draft/schema.json` (and downstream `docs/specification/draft/schema.mdx`). No per-extension generator is required there. Both generators leave objects open (no `additionalProperties: false`), so the generated shape matches without flag changes.
3. Published documents update their `$schema` to point at the main spec's hosted schema URL (e.g., `https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json` served from `modelcontextprotocol/static`).
4. This repository is archived with a pointer to the relevant section of `schema/draft/schema.ts` in the main spec.

The `schema.ts` in this repo is deliberately structured to be copy-pasted into the main spec's `schema/draft/schema.ts` with no transformation other than removing the inlined `MetaObject` / `Icon` definitions.

## References

- [SEP-2127: MCP Server Cards](https://modelcontextprotocol.io/seps/2127-mcp-server-cards) ([pull request](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2127))
- [SEP-2133: Extensions framework (PR)](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2133)
- Abandoned core spec PR (superseded by this repo): [modelcontextprotocol#2652](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2652)
- [MCP Registry `server.json` schema](https://github.com/modelcontextprotocol/registry/blob/main/docs/reference/server-json/generic-server-json.md)
