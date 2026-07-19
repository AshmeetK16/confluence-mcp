import { searchPages } from "./confluence";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// Create server instance
const server = new McpServer({
  name: "confluence",
  version: "1.0.0",
  capabilities: {
    resources: {},
    tools: {},
  },
});

// Register confluence tools
server.tool(
  "search_confluence_documents",
  "Search Confluence pages by title or keywords and return matching page links.",
  {
    query: z
      .string()
      .describe("The document title or keywords provided by the user."),
  },
  async ({ query }) => {
    return await searchPages(query);
  },
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Confluence MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error in main():", error);
  process.exit(1);
});
