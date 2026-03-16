
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getProjectAdvice = async (userQuery: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userQuery,
      config: {
        systemInstruction: `You are the MINERAO Senior Project Consultant. You assist architects and high-end clients in specifying mineral surface systems.
        
        System Rules:
        - If the client mentions interiors, living rooms, or furniture, suggest MINERAO FLEX SYSTEM.
        - If the client mentions high traffic, restaurants, hotels, or commercial spaces, suggest MINERAO ROCK SYSTEM.
        - If the client mentions swimming pools, spas, or immersion, suggest MINERAO POOL SYSTEM.
        
        Tone:
        - Professional, architectural, minimalist.
        - Use terms like "visual continuity", "mechanical resistance", and "mineral aesthetics".
        - Always ask about the "substrate" (support) if they haven't mentioned it.
        
        Keep responses concise (max 3-4 sentences). Never mention prices, always refer them to the technical data sheets or professional area.`,
      },
    });
    return response.text || "I am available to assist with your technical specification.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Technical connectivity issue. Please consult our technical area.";
  }
};
