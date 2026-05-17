import type {
  ToolResult,
  ToolContext,
} from "../types/index.js";

export async function executeAgentTool(
  args: Record<string, unknown>,
  _context: ToolContext
): Promise<ToolResult> {

  return {
    success: true,
    content:
      `Agent completed task: ${args.task}`,
  };
}