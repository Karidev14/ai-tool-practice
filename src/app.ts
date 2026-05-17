
import { executeTool } from "./tools/index.js";
async function main() {

  console.log(
    "\n======================"
  );

  console.log(
    "AI TOOL RUNNER"
  );

  console.log(
    "======================\n"
  );

  const tasks = [

   "What is Angular JS ",

    "Calculate 50 * 20 + 10",

    "Call a REST API",

    "Delegate task to another agent",
  ];

  for (const task of tasks) {

    console.log(
      `\nUSER TASK: ${task}`
    );

    const result =
      await executeTool(task);

    console.log(
      "\nRESULT:"
    );

    console.log(
      result.content
    );
  }
}

main();