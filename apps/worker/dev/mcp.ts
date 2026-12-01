import { handleMcpRequest } from '../src/app/mcp/server'
import { mcpCodeModeEnabled, type McpWorkerEnv } from '../src/app/mcp-config'

/** Local protocol fixture: synthetic data, no database and no production imports of this entrypoint. */
export default {
  async fetch(request: Request, env: McpWorkerEnv = {}): Promise<Response> {
    if (new URL(request.url).pathname !== '/mcp') return new Response('Not Found', { status: 404 })
    return handleMcpRequest(request, {
      principal: { userId: 'demo-account' },
      codeMode: mcpCodeModeEnabled(env),
      capabilities: { account: { async getBasicProfile() { return { username: 'demo' } } } },
      authorizeConnection: async () => {},
      transport: {
        publicOrigin: 'http://127.0.0.1:8788',
        allowedHostnames: ['127.0.0.1'], allowedOriginHostnames: ['127.0.0.1'],
      },
    })
  },
}
