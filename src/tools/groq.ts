import Groq from "groq-sdk";
import dotenv from "dotenv";

dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function askGroq(
  prompt: string
) {

  const response =
    await groq.chat.completions.create({

      model: "llama-3.3-70b-versatile",

      messages: [

        {
          role: "system",

          content: `
You are an AI tool selector.

TOOLS:

1. search
Use for:
- tutorials
- articles
- learning resources
- web searches
- information lookup

2. javascript
Use for:
- math
- calculations
- solving expressions

3. rest
Use for:
- API calls
- fetching data

4. agent
Use for:
- delegation
- workflows

Return ONLY valid JSON.

Examples:

User:
Search JavaScript tutorials

Response:
{
  "tool": "search"
}

User:
Calculate 50 * 10

Response:
{
  "tool": "javascript"
}
`,
        },

        {
          role: "user",
          content: prompt,
        },
      ],
    });

  const content =
    response.choices[0]
      ?.message
      ?.content ?? "";

  return JSON.parse(content);
}