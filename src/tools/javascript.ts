import vm from "node:vm";

export async function executeJavaScriptTool(
  args: Record<string, unknown>
) {

  try {

    const code =
      String(args.code);

    const result =
      vm.runInNewContext(code);

    return {
      success: true,
      content: String(result),
    };

  } catch (error) {

    return {
      success: false,
      content: "",
      error:
        error instanceof Error
          ? error.message
          : "Unknown error",
    };
  }
}