import { tools } from "./index.js";

import { askGroq } from "./groq.js";

export async function executeTool(
  task: string
) {

  console.log(
    "\n[Executor] Processing task..."
  );

  // Ask AI which tool to use
 const aiResponse =
  await askGroq(task);

const toolName =
  aiResponse.tool;

  console.log(
    `[AI] Selected Tool: ${toolName}`
  );

  const tool =
    tools[
      toolName as keyof typeof tools
    ];

  if (!tool) {

    return {
      success: false,
      content: "",
      error: "No matching tool found",
    };
  }

  // Dynamic arguments
  if (toolName === "search") {

    return tool(
      {
        query: task,
      },
      {}
    );
  }

  if (
    toolName === "javascript"
  ) {

    const expression =
     task
  .toLowerCase()
  .replace("calculate", "")
        .trim();

    return tool(
      {
        code: expression,
      },
      {}
    );
  }

  if (toolName === "rest") {

    return tool({}, {});
  }

  if (toolName === "agent") {

    return tool(
      {
        task,
      },
      {}
    );
  }

  return {
    success: false,
    content: "",
    error: "Unknown tool",
  };
}