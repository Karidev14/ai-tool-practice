export interface ToolResult {
  content: string;
  success: boolean;
  error?: string;
}

export interface ToolContext {
  variables?: Record<string, unknown>;
}