
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getProjectAdvice = async (userQuery: string) => {
  if (!process.env.API_KEY) return "AI services are currently unavailable. Please contact us directly.";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userQuery,
      config: {
        systemInstruction: `You are the MINERAO Project Assistant. You help architects and homeowners choose the right microcement systems.
        Available systems:
        - MINERAL (Traditional, refined, for walls/floors)
        - ROCK (Extremely hard, for commercial high traffic)
        - POOL (Waterproof, textured for swimming pools)
        - FLOW (Self-leveling decorative concrete)
        Always maintain a premium, architectural, and professional tone. Keep responses brief (max 3 sentences).`,
      },
    });
    return response.text || "I'm here to help with your mineral surface projects.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Something went wrong. Let me try that again.";
  }
};
