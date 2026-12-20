import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { createSkillRegistryMcpServer } from './server';

/**
 * Stdio MCP Server Entrypoint (used by Claude Code, Cursor, Claude Desktop).
 *
 * IMPORTANT: Over stdio transport, stdout is strictly reserved for JSON-RPC 2.0
 * protocol frames. Never call console.log() here — always log diagnostics to stderr.
 */
async function main() {
  const server = createSkillRegistryMcpServer();
  const transport = new StdioServerTransport();

  await server.connect(transport);
  console.error('[MCP] ai-skill-registry stdio server listening on stdin/stdout');
}

main().catch((error) => {
  console.error('[MCP] Fatal error in stdio server:', error);
  process.exit(1);
});
