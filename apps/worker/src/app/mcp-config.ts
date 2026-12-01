import { ApiError } from "../platform/http/api-error";

export interface McpWorkerEnv {
  MCP_CODE_MODE?: unknown;
}

export function mcpCodeModeEnabled(env: McpWorkerEnv): boolean {
  switch (env.MCP_CODE_MODE) {
    case undefined:
    case true:
    case "true":
      return true;
    case false:
    case "false":
      return false;
    default:
      throw ApiError.internal("server_misconfigured", "MCP_CODE_MODE must be true or false");
  }
}
