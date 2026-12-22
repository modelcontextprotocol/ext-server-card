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
    A[Client] --> B["Fetch AI Catalog<br/>/.well-known/ai-catalog.json"]
    B --> C[AI Catalog]
    C -->|entry url| D[Fetch Server Card]
    C -->|entry data| E[Inline Server Card]
    D --> F["Read remotes:<br/>transport + endpoint"]
    E --> F
    F --> G[Connect over MCP]
    G --> H["Live capabilities,<br/>tools, resources"]
```

The catalog is the only well-known document. A Server Card can live at whatever URL the
catalog entry points to. The card gives the client enough to connect. Tools, resources and
capabilities come from the live connection.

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
