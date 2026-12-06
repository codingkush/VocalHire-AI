"use server";

import { auth } from "@clerk/nextjs/server";

export async function generateInterviewContent(prompt, form, responseType) {
  if (!auth().userId) throw new Error("Sign in to continue.");
  if (typeof prompt !== "string" || !prompt.trim() || prompt.length > 20000) {
    throw new Error("Invalid interview prompt.");
  }

  const parts = [{ text: prompt }];
  const audio = form?.get("audio");
  if (audio) {
    const acceptedTypes = ["audio/webm", "audio/wav", "audio/mp4", "audio/ogg"];
    if (!acceptedTypes.includes(audio.type) || !audio.size || audio.size > 700000) {
      throw new Error("Unsupported or oversized recording.");
    }
    parts.push({ inlineData: { mimeType: audio.type, data: Buffer.from(await audio.arrayBuffer()).toString("base64") } });
  }

  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("Gemini is not configured.");
  const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent", {
    method: "POST",
    headers: { "content-type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      contents: [{ parts }],
      generationConfig: responseType === "recordedAnswer" ? {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            transcript: { type: "STRING" },
            feedback: { type: "STRING" },
            rating: { type: "INTEGER" },
          },
          required: ["transcript", "feedback", "rating"],
        },
      } : undefined,
    }),
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok) throw new Error(`Gemini request failed (${response.status}).`);
  const data = await response.json();
  const content = data.candidates?.[0]?.content?.parts?.map(part => part.text ?? "").join("").trim();
  if (!content) throw new Error("Gemini returned no content.");
  return content;
}
