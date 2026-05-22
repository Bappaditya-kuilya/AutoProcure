# Devfolio MCP Integration Guide

## Setup

1. Go to [devfolio.co/settings/mcp](https://devfolio.co/settings/mcp)
2. Click "Generate API Key"
3. Copy the MCP URL

## Configuration

Add to your MCP client (Claude Code, Cursor, etc.):

```json
{
  "mcpServers": {
    "devfolio": {
      "url": "https://mcp.devfolio.co/mcp"
    }
  }
}
```

Add your private API key in the MCP client's secret or auth field instead of committing it to the repo.

## Usage

Once connected, your AI assistant can:
- Read your codebase context
- Help write submission descriptions
- Upload project screenshots
- Submit your project to the hackathon
- Suggest track-specific improvements

## For AutoProcure OS

The MCP server helps optimize the submission for the **LocusFounder** track by:
- Ensuring Locus API integration is properly documented
- Highlighting autonomous business/revenue aspects
- Verifying all submission requirements are met
