import { defineConfig } from "vitepress";
import { withMermaid } from "vitepress-plugin-mermaid";

export default withMermaid(
  defineConfig({
    title: "MCP Server Cards",
    description:
      "Understand and create Server Cards, an official MCP extension for remote servers.",
    head: [["link", { rel: "icon", href: "/mcp.png" }]],
    srcExclude: ["core-maintainer-roadmap.md"],
    cleanUrls: true,
    themeConfig: {
      logo: { light: "/mcp.png", dark: "/mcp-dark.png" },
      nav: [
        { text: "Overview", link: "/guide/overview" },
        { text: "Create a card", link: "/guide/create-card" },
        { text: "Reference", link: "/reference/" },
        {
          text: "SEP-2127",
          link: "https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2127",
        },
        {
          text: "Specification",
          link: "https://modelcontextprotocol.io/specification",
        },
      ],
      sidebar: [
        {
          text: "Getting started",
          items: [
            { text: "Overview", link: "/guide/overview" },
            { text: "Create a card", link: "/guide/create-card" },
            { text: "SDK support", link: "/guide/sdk-support" },
          ],
        },
        {
          text: "Technical reference",
          items: [
            { text: "Discovery and transport", link: "/discovery" },
            { text: "Schema and specification", link: "/reference/" },
          ],
        },
      ],
      socialLinks: [
        {
          icon: "github",
          link: "https://github.com/modelcontextprotocol/ext-server-card",
        },
      ],
    },
    mermaid: {
      htmlLabels: false,
      flowchart: { htmlLabels: false },
    },
  }),
);
