import { Router, Request, Response } from 'express';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { createSkillRegistryMcpServer } from '../mcp/server';

const mcpRoutes = Router();

/**
 * Stateless Streamable HTTP MCP Endpoint (POST /mcp)
 *
 * Each request creates a fresh McpServer + StreamableHTTPServerTransport pair
 * so multiple remote clients (Cursor, Claude Code, custom agents) can call
 * tools, read resources, and fetch prompts concurrently without session leaks.
 */
mcpRoutes.post('/', async (req: Request, res: Response) => {
  const server = createSkillRegistryMcpServer();
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });

  res.on('close', () => {
    transport.close().catch(() => {});
    server.close().catch(() => {});
  });

  try {
    await server.connect(transport);
    await transport.handleRequest(req, res, req.body);
  } catch (error) {
    console.error('[MCP HTTP] Request handling error:', error);
    if (!res.headersSent) {
      res.status(500).json({
        jsonrpc: '2.0',
        error: {
          code: -32603,
          message: 'Internal MCP server error',
        },
        id: null,
      });
    }
  }
});

/**
 * GET /mcp and DELETE /mcp return 405 in stateless mode per MCP Streamable HTTP spec.
 */
const methodNotAllowed = (_req: Request, res: Response) => {
  res.status(405).json({
    jsonrpc: '2.0',
    error: {
      code: -32000,
      message: 'Method not allowed in stateless MCP mode. Use POST /mcp.',
    },
    id: null,
  });
};

mcpRoutes.get('/', methodNotAllowed);
mcpRoutes.delete('/', methodNotAllowed);

export { mcpRoutes };
