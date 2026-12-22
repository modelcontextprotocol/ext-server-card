# Discovery with Server Cards

AI Catalogs and Server Cards play different roles in discovery:

- An [**AI Catalog**](https://github.com/Agent-Card/ai-catalog) advertises AI artifacts. It
  can point to Server Cards or include them inline.
- A **Server Card** describes one remote MCP server, including its identity and connection
  details.

For domain-level automatic discovery, a host may publish its AI Catalog at
`/.well-known/ai-catalog.json`. A catalog can also be served from another URL. The catalog's
entry tells a client where to fetch a Server Card or provides the card data directly.

```mermaid
flowchart TD
    A[Client] --> B["GET AI Catalog<br/>/.well-known/ai-catalog.json"]
    B --> C[Catalog entry]
    C -->|card URL or inline| D[Server Card]
    D --> E["Transport +<br/>endpoint URL"]
    D --> F["Headers + variables<br/>(user inputs, secrets)"]
    D --> G["Protocol versions"]
    E --> H[Connect over MCP]
    F --> H
    G --> H
    H --> I["server/discover:<br/>capabilities"]
```

The catalog is the well-known document. Each catalog entry gives the card's URL or includes
the card inline. By default a server can host its card at `<streamable-http-url>/server-card`,
for example `https://example.com/mcp/server-card`, but any URL the catalog points to works.

Before connecting, the client reads each remote in the card: its transport and endpoint URL,
the headers and variables it needs (including any secrets to collect from the user), and the
protocol versions it supports. Capabilities, tools and resources are negotiated over the live
connection, starting with `server/discover`.

## What the card describes

A card can include a server name, version, and short description. It can also include optional
display and project information, icons, and remote HTTP endpoints with their connection
configuration.

The card does not list the server's tools, resources, or prompts. Those are learned from the
server through MCP after connecting; a card is static metadata, not a replacement for the live
protocol connection.

## Continue to the technical details

See [Discovery and transport](/discovery) for the MCP-specific flow, exact well-known path,
and catalog entry format. To start with a concrete example, continue to
[Create a card](/guide/create-card).

> **Official MCP extension:** Server Cards are described in
> [SEP-2127](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2127).
