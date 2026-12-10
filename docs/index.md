---
layout: home

hero:
  name: MCP Server Cards
  text: Discover servers across the agentic web
  tagline: "An official MCP extension: AI Catalogs help clients find Server Cards, and cards describe remote server connections."
  actions:
    - theme: brand
      text: Understand Server Cards
      link: /guide/overview
    - theme: alt
      text: Create a card
      link: /guide/create-card
---

## From a domain to a server

For domain-level discovery, a host may publish an AI Catalog at
`/.well-known/ai-catalog.json`. An [AI Catalog](https://github.com/Agent-Card/ai-catalog)
advertises AI artifacts; an entry can point to a Server Card or include one inline. The
catalog and the card are separate documents.

The Server Card describes one remote MCP server's identity and connection details. Clients can
use catalogs to discover cards, then use a card to learn how to connect. Together, AI Catalogs
and Server Cards support automatic discovery of MCP servers across the agentic web.

The well-known path is a standard location for automated domain-level discovery, not the only
place a catalog can be served. The card itself can be hosted at any unreserved URL.

## Find your way around

- [Start with the overview](/guide/overview) for the relationship between catalogs and cards.
- [Create a card](/guide/create-card) from the smallest valid example in this repository.
- [Open the technical reference](/reference/) for discovery details, the JSON Schema, and SEP-2127.

For the exact discovery paths and client flow, see
[Discovery and transport](/discovery). SEP-2127 and the schema remain the technical references.
