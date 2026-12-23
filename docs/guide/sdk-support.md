---
title: Use your SDK
description: Build and serve a Server Card with the official MCP SDKs. Swift and TypeScript have merged support; the other SDKs have it in progress.
---

# Use your SDK

Most servers will not write a Server Card by hand. The official MCP SDKs build the card from
the server's own identity, validate it, and serve it at the reserved
`<streamable-http-url>/server-card` location with the right media type and headers.

::: warning Experimental
SDK support is experimental. Swift and TypeScript have merged support; in the other SDKs it is
still a pull request whose API may change before it is merged. TypeScript support is not in a
release yet: the latest published `@modelcontextprotocol/server`, 2.6.0, predates it. Until your
SDK supports Server Cards, you can [write a card by hand](/deep-dive/writing-a-card).
:::

| SDK        | Implementation                                                                                    | Tracking issue                                                                            | Status                                |
| ---------- | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ------------------------------------- |
| Swift      | [swift-sdk#340](https://github.com/modelcontextprotocol/swift-sdk/pull/340)                       | None                                                                                      | Merged                                |
| Python     | [python-sdk#2951](https://github.com/modelcontextprotocol/python-sdk/pull/2951)                   | [python-sdk#4208](https://github.com/modelcontextprotocol/python-sdk/issues/4208)         | Open PR                               |
| Go         | [go-sdk#1024](https://github.com/modelcontextprotocol/go-sdk/pull/1024)                           | [go-sdk#1621](https://github.com/modelcontextprotocol/go-sdk/issues/1621)                 | Open PR                               |
| TypeScript | [typescript-sdk#3426](https://github.com/modelcontextprotocol/typescript-sdk/pull/3426)           | [typescript-sdk#3406](https://github.com/modelcontextprotocol/typescript-sdk/issues/3406) | Merged, not yet released              |
| Rust       | [rust-sdk#1731](https://github.com/modelcontextprotocol/rust-sdk/pull/1731)                       | [rust-sdk#1592](https://github.com/modelcontextprotocol/rust-sdk/issues/1592)             | Draft PR                              |
| Kotlin     | [kotlin-sdk#1278](https://github.com/modelcontextprotocol/kotlin-sdk/pull/1278)                   | [kotlin-sdk#1279](https://github.com/modelcontextprotocol/kotlin-sdk/issues/1279)         | Draft PR                              |
| PHP        | [php-sdk#829](https://github.com/modelcontextprotocol/php-sdk/pull/829)                           | [php-sdk#830](https://github.com/modelcontextprotocol/php-sdk/issues/830)                 | Draft PR                              |
| C#         | [csharp-sdk#2128](https://github.com/modelcontextprotocol/csharp-sdk/pull/2128)                   | [csharp-sdk#1912](https://github.com/modelcontextprotocol/csharp-sdk/issues/1912)         | Draft PR                              |
| Ruby       | [ruby-sdk#834](https://github.com/modelcontextprotocol/ruby-sdk/pull/834), by the SDK maintainers | [ruby-sdk#795](https://github.com/modelcontextprotocol/ruby-sdk/issues/795)               | Open PR                               |
| Java       | [java-sdk#1426](https://github.com/modelcontextprotocol/java-sdk/pull/1426)                       | [java-sdk#1427](https://github.com/modelcontextprotocol/java-sdk/issues/1427)             | PR closed until the issue is assigned |

## Serve a card

Each example builds a card for a server at `https://dice.example.com/mcp`, serves it at
`https://dice.example.com/mcp/server-card`, and publishes an
[AI Catalog](https://github.com/Agent-Card/ai-catalog) at `/.well-known/ai-catalog.json` that
points to it. The TypeScript example is from the SDK's documentation; the Python and Go examples
are shortened from the documentation in each pull request. For the other SDKs, see the table
above.

::: code-group

```ts [TypeScript]
import type { McpHandlerRequestOptions } from "@modelcontextprotocol/server";
import { createMcpHandler, McpServer } from "@modelcontextprotocol/server";
import {
  createAiCatalogHandler,
  createServerCardHandler,
} from "@modelcontextprotocol/server/ext/server-card";

const buildServer = () =>
  new McpServer({
    name: "com.example/dice-roller",
    version: "1.0.0",
    description: "Rolls dice for tabletop games.",
  });

const mcp = createMcpHandler(buildServer);
const url = "https://dice.example.com/mcp";
const card = createServerCardHandler(buildServer(), { url });
const catalog = createAiCatalogHandler([card]);

export default {
  fetch(request: Request, options?: McpHandlerRequestOptions) {
    const { pathname } = new URL(request.url);
    if (pathname === "/mcp/server-card") return card.fetch(request);
    if (pathname === "/.well-known/ai-catalog.json")
      return catalog.fetch(request);
    return mcp.fetch(request, options);
  },
};
```

```python [Python]
from mcp.server.experimental.ai_catalog import ai_catalog_route, server_card_entry
from mcp.server.experimental.server_card import build_server_card, server_card_route
from mcp.server.lowlevel import Server
from mcp.server.transport_security import TransportSecuritySettings
from mcp.shared.experimental.ai_catalog import AICatalog

server = Server(
    "dice-roller",
    version="1.0.0",
    description="Rolls dice for tabletop games.",
)

endpoint_url = "https://dice.example.com/mcp"
card = build_server_card(server, name="com.example/dice-roller", url=endpoint_url)
catalog = AICatalog(
    spec_version="1.0",
    entries=[server_card_entry(card, f"{endpoint_url}/server-card")],
)

security = TransportSecuritySettings(
    allowed_hosts=["dice.example.com", "dice.example.com:*"],
    allowed_origins=["https://dice.example.com"],
)
app = server.streamable_http_app(transport_security=security)
app.router.routes[0:0] = [
    server_card_route(card, path="/mcp/server-card"),
    ai_catalog_route(catalog),
]
```

```go [Go]
import (
	"log"
	"net/http"

	"github.com/modelcontextprotocol/go-sdk/extensions/servercard"
	"github.com/modelcontextprotocol/go-sdk/mcp"
)

card, err := servercard.BuildServerCard(&mcp.Implementation{
	Name:        "com.example/dice-roller",
	Description: "Rolls dice for tabletop games.",
	Version:     "1.0.0",
})
if err != nil {
	log.Fatal(err)
}
cardHandler, err := servercard.NewHandler(card, "https://dice.example.com/mcp")
if err != nil {
	log.Fatal(err)
}
catalogHandler, err := servercard.NewCatalogHandler(
	[]servercard.CatalogEntry{cardHandler.Entry()}, nil)
if err != nil {
	log.Fatal(err)
}

mux := http.NewServeMux()
mux.Handle("/mcp/server-card", cardHandler)
mux.Handle(servercard.CatalogPath, catalogHandler)
```

:::

The handlers set the media type, CORS and caching headers, and answer `If-None-Match` with
`304 Not Modified`. Clients fetch the card and catalog before connecting, so route them ahead of
your authentication and `Origin` checks. Keep secrets out of both documents.

## Consume cards as a client

The Python, Go and TypeScript work above is server-side only. Client helpers are coming to
the SDKs as separate pull requests and will be linked here when they are ready. The Swift SDK's
merged support already includes `ServerCard.fetch`, which reads a card from a known URL and
sends `If-None-Match`; it does not discover cards through an AI Catalog.

Until your SDK has client support, see [Consume Server Cards](/guide/clients) for how a client
or agent harness can fetch and use cards directly.

## Learn more

- Each SDK's documentation covers options not shown here, such as icons, repository metadata,
  headers, URL variables, inline catalog entries, and hosting the card at another URL.
- [Writing a card by hand](/deep-dive/writing-a-card) explains the card format field by field.
