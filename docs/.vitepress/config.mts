import { defineConfig } from "vitepress";
import { withMermaid } from "vitepress-plugin-mermaid";

export default withMermaid(
  defineConfig({
    title: "MCP Server Cards Extension",
    description:
      "Documentation for the MCP Server Cards extension: discover remote MCP servers through AI Catalogs and describe how to connect to them.",
    head: [["link", { rel: "icon", href: "/mcp.png" }]],
    srcExclude: ["core-maintainer-roadmap.md"],
    cleanUrls: true,
    themeConfig: {
      logo: { light: "/mcp.png", dark: "/mcp-dark.png" },
      outline: [2, 3],
      nav: [
        { text: "Guide", link: "/guide/overview" },
        { text: "SDKs", link: "/guide/sdk-support" },
        { text: "Clients", link: "/guide/clients" },
        {
          text: "SEP-2127",
          link: "https://modelcontextprotocol.io/seps/2127-mcp-server-cards",
        },
        { text: "Specification", link: "/discovery" },
      ],
      sidebar: [
        {
          text: "Introduction",
          items: [
            { text: "Overview", link: "/" },
            { text: "How discovery works", link: "/guide/overview" },
            { text: "Use your SDK", link: "/guide/sdk-support" },
            { text: "Consume Server Cards", link: "/guide/clients" },
          ],
        },
        {
          text: "Deep dive",
          items: [
            {
              text: "Writing a card by hand",
              link: "/deep-dive/writing-a-card",
            },
          ],
        },
        {
          text: "Specification",
          items: [
            { text: "Discovery and transport", link: "/discovery" },
            { text: "Schema and references", link: "/reference/" },
          ],
        },
      ],
      socialLinks: [
        {
          icon: "github",
          link: "https://github.com/modelcontextprotocol/ext-server-card",
        },
      ],
      search: {
        provider: "local",
      },
    },
    mermaid: {
      htmlLabels: false,
      flowchart: { htmlLabels: false },
    },
  }),
);
