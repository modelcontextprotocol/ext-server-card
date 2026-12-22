---
title: Use your SDK
description: Build and serve a Server Card with the official MCP SDKs. Swift has merged support; the other SDKs have it in progress.
---

# Use your SDK

Most servers will not write a Server Card by hand. The official MCP SDKs build the card from
the server's own identity, validate it, and serve it at the reserved
`<streamable-http-url>/server-card` location with the right media type and headers.

::: warning In progress
SDK support is experimental. The Swift SDK has merged support; in the other SDKs it is still a
pull request whose API may change before it is merged. Until your SDK supports Server Cards, you
can [write a card by hand](/deep-dive/writing-a-card).
:::

| SDK        | Implementation                                                                                                                                                          | Tracking issue                                                                            | Status                                |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ------------------------------------- |
| Swift      | [swift-sdk#340](https://github.com/modelcontextprotocol/swift-sdk/pull/340)                                                                                             | None                                                                                      | Merged                                |
| Python     | [python-sdk#2951](https://github.com/modelcontextprotocol/python-sdk/pull/2951)                                                                                         | [python-sdk#4208](https://github.com/modelcontextprotocol/python-sdk/issues/4208)         | Open PR                               |
| Go         | [go-sdk#1024](https://github.com/modelcontextprotocol/go-sdk/pull/1024)                                                                                                 | [go-sdk#1621](https://github.com/modelcontextprotocol/go-sdk/issues/1621)                 | Open PR                               |
| TypeScript | [typescript-sdk#3407](https://github.com/modelcontextprotocol/typescript-sdk/pull/3407), into [#2527](https://github.com/modelcontextprotocol/typescript-sdk/pull/2527) | [typescript-sdk#3406](https://github.com/modelcontextprotocol/typescript-sdk/issues/3406) | Draft PR                              |
| Rust       | [rust-sdk#1731](https://github.com/modelcontextprotocol/rust-sdk/pull/1731)                                                                                             | [rust-sdk#1592](https://github.com/modelcontextprotocol/rust-sdk/issues/1592)             | Draft PR                              |
| Kotlin     | [kotlin-sdk#1278](https://github.com/modelcontextprotocol/kotlin-sdk/pull/1278)                                                                                         | [kotlin-sdk#1279](https://github.com/modelcontextprotocol/kotlin-sdk/issues/1279)         | Draft PR                              |
| PHP        | [php-sdk#829](https://github.com/modelcontextprotocol/php-sdk/pull/829)                                                                                                 | [php-sdk#830](https://github.com/modelcontextprotocol/php-sdk/issues/830)                 | Draft PR                              |
| C#         | [csharp-sdk#2128](https://github.com/modelcontextprotocol/csharp-sdk/pull/2128)                                                                                         | [csharp-sdk#1912](https://github.com/modelcontextprotocol/csharp-sdk/issues/1912)         | Draft PR                              |
| Ruby       | [ruby-sdk#834](https://github.com/modelcontextprotocol/ruby-sdk/pull/834), by the SDK maintainers                                                                       | [ruby-sdk#795](https://github.com/modelcontextprotocol/ruby-sdk/issues/795)               | Open PR                               |
| Java       | [java-sdk#1426](https://github.com/modelcontextprotocol/java-sdk/pull/1426)                                                                                             | [java-sdk#1427](https://github.com/modelcontextprotocol/java-sdk/issues/1427)             | PR closed until the issue is assigned |

## Serve a card

Each example builds a card for a server at `https://dice.example.com/mcp` and serves it at
`https://dice.example.com/mcp/server-card`. The examples are shortened from the documentation
in each pull request. For the other SDKs, see the pull requests in the table above.

::: code-group

```python [Python]
from mcp.server.experimental.ai_catalog import mount_ai_catalog, server_card_entry
from mcp.server.experimental.server_card import build_server_card, mount_server_card
from mcp.server.lowlevel import Server
from mcp.shared.experimental.ai_catalog import AICatalog
from mcp.shared.experimental.server_card import Remote

server = Server(
    "dice-roller",
    version="1.0.0",
    description="Rolls dice for tabletop games.",
)

card = build_server_card(
    server,
    name="com.example/dice-roller",
    remotes=[Remote(type="streamable-http", url="https://dice.example.com/mcp")],
)

app = server.streamable_http_app()
mount_server_card(app, card, path="/mcp/server-card")

# Advertise the card in the domain's AI Catalog at /.well-known/ai-catalog.json
card_url = "https://dice.example.com/mcp/server-card"
catalog = AICatalog(spec_version="1.0", entries=[server_card_entry(card, card_url)])
mount_ai_catalog(app, catalog)
```

```go [Go]
import (
	"log"
	"net/http"

	"github.com/modelcontextprotocol/go-sdk/extensions/servercard"
	"github.com/modelcontextprotocol/go-sdk/mcp"
)

card, err := servercard.BuildServerCard(
	&mcp.Implementation{Name: "com.example/dice-roller", Version: "1.0.0"},
	servercard.WithName("com.example/dice-roller"),
	servercard.WithDescription("Rolls dice for tabletop games."),
	servercard.WithRemotes(servercard.Remote{
		Type: servercard.RemoteTypeStreamableHTTP,
		URL:  "https://dice.example.com/mcp",
	}),
)
if err != nil {
	log.Fatal(err)
}

mux := http.NewServeMux()
servercard.Mount(mux, "/mcp/server-card", card)
```

```ts [TypeScript]
import { createMcpHandler, McpServer } from "@modelcontextprotocol/server";
import {
  aiCatalogResponse,
  buildAICatalog,
  buildServerCard,
  getServerCardUrl,
  serverCardCatalogEntry,
  serverCardResponse,
} from "@modelcontextprotocol/server/ext/server-card";

const serverInfo = { name: "com.example/dice-roller", version: "1.0.0" };
const mcpUrl = new URL("https://dice.example.com/mcp");

const card = buildServerCard({
  name: "com.example/dice-roller",
  description: "Rolls dice for tabletop games.",
  serverInfo,
  remotes: [{ type: "streamable-http", url: mcpUrl.href }],
});
const catalog = buildAICatalog({
  entries: [serverCardCatalogEntry(card, { url: getServerCardUrl(mcpUrl) })],
});

const handler = createMcpHandler(() => new McpServer(serverInfo));

async function fetchHandler(request: Request): Promise<Response> {
  return (
    serverCardResponse(request, { card, mcpUrl }) ??
    aiCatalogResponse(request, { catalog }) ??
    (await handler.fetch(request))
  );
}
```

:::

The Python and TypeScript examples also publish an [AI Catalog](https://github.com/Agent-Card/ai-catalog)
so clients that know only the domain can find the card. The Go helper serves the card; publish
the catalog separately.

Catalogs and cards used for public discovery are publicly accessible, and clients fetch them
before connecting. If your server applies authentication to every request, exclude the card
and catalog paths.

## Discover servers as a client

The Python and TypeScript pull requests also include client helpers that fetch a domain's AI
Catalog and return validated cards: `discover_server_cards` in Python and
`discoverServerCards` in TypeScript. Treat the results as advisory and prefer what the server
reports after connecting.

## Learn more

- Each pull request's documentation covers options not shown here, such as icons, repository
  metadata, headers, URL variables, and caching.
- [Writing a card by hand](/deep-dive/writing-a-card) explains the card format field by field.
