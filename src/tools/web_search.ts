import Groq from "groq-sdk";
import dotenv from "dotenv";

dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function executeWebSearchTool(
  args: Record<string, unknown>
) {

  try {

    const query =
      String(args.query);

    const response =
      await groq.chat.completions.create({

        model: "llama-3.3-70b-versatile",

        messages: [

          {
            role: "system",

            content: `
You are a helpful AI search assistant.

Provide short and clear educational answers.
`,
          },

          {
            role: "user",
            content: query,
          },
        ],
      });

    const result =
      response.choices[0]
        ?.message
        ?.content ?? "No result";

    return {
      success: true,
      content: result,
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