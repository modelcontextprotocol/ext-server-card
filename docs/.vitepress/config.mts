import { defineConfig } from "vitepress";

export default defineConfig({
  title: "MCP Server Cards",
  description:
    "Understand and create Server Cards, an official MCP extension for remote servers.",
  srcExclude: ["core-maintainer-roadmap.md"],
  cleanUrls: true,
  themeConfig: {
    nav: [
      { text: "Overview", link: "/guide/overview" },
      { text: "Create a card", link: "/guide/create-card" },
      { text: "Reference", link: "/reference/" },
    ],
    sidebar: [
      {
        text: "Getting started",
        items: [
          { text: "Overview", link: "/guide/overview" },
          { text: "Create a card", link: "/guide/create-card" },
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
});
