# Confluence MCP server

This server exposes a Model Context Protocol tool for searching Confluence
pages. Use it to find Renovate documentation or any other pages available to
the configured Confluence account.

## Configuration

Create a `.env` file (keep it out of source control):

```dotenv
CONFLUENCE_BASE_URL=https://your-company.atlassian.net
CONFLUENCE_EMAIL=your-email@example.com
CONFLUENCE_API_TOKEN=your-api-token
```

## Run locally

```bash
npm install
npm run dev
```

The server communicates over stdio. Configure your MCP client to launch:

```json
{
  "mcpServers": {
    "confluence": {
      "command": "npx",
      "args": ["tsx", "src/index.ts"]
    }
  }
}
```

## Search for Renovate documents

Invoke `search_confluence_documents` with the query `Renovate`. Results include
the Confluence page ID, title, and URL. More specific queries such as
`Renovate configuration` or `Renovate onboarding` narrow the results.

Do not commit `.env` or share the API token.
