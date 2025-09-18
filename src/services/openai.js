// openai.js
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true, // ⚠️ 前端測試必加
});

export async function chatWithGPT(messages) {
  try {
    const response = await client.responses.create({
      model: "gpt-4o-mini",
      input: messages.map((m) => `${m.role}: ${m.content}`).join("\n"),
      store: true,
    });

    return response.output_text;
  } catch (err) {
    console.error("OpenAI API 錯誤:", err);
    throw err;
  }
}
