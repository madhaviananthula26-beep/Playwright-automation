# MCP server (minimal)

This workspace now includes a minimal MCP-like server implementation for local testing.

Quick start

1. Install dependencies:

```bash
npm install
```

2. Run the server (development):

```bash
npm run mcp:start
```

This starts an HTTP status endpoint at `/status` and a WebSocket MCP endpoint at `/mcp` (port `4000` by default).

You can change the port with an environment variable:

```bash
MCP_PORT=5000 npm run mcp:start
```

Notes

- The server is a minimal example. You can extend the protocol and persistence as needed.
- To build for production, run `npm run mcp:build`.
