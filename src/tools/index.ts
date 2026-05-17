import { executeWebSearchTool } from "./web_search.js";
import { executeJavaScriptTool } from "./javascript.js";
import { executeRestTool } from "./rest.js";
import { executeAgentTool } from "./agent.js";

export const tools = {

  search: executeWebSearchTool,

  javascript: executeJavaScriptTool,

  rest: executeRestTool,

  agent: executeAgentTool,
};

export * from "./executor.js";