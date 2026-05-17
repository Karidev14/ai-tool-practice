import type {
  ToolResult,
  ToolContext,
} from "../types/index.js";

export async function executeRestTool(
  _args: Record<string, unknown>,
  _context: ToolContext
): Promise<ToolResult> {

  try {

    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos/1"
    );

    const data = await response.json();

    return {
      success: true,
      content: JSON.stringify(data, null, 2),
    };

  } catch (error) {

    return {
      success: false,
      content: "",
      error:
        error instanceof Error
          ? error.message
          : "Unknown Error",
    };
  }
}