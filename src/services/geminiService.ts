import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function analyzePerformance(playerName: string, stats: string) {
  const model = "gemini-3-flash-preview";
  const prompt = `Analyze the performance of the football player ${playerName} based on these recent stats: ${stats}. 
  Provide a detailed scouting report including:
  1. Key Strengths
  2. Areas for Improvement
  3. Tactical Fit
  4. Overall Rating (0-100)
  
  Format the response in Markdown.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    return response.text || "No analysis generated.";
  } catch (error) {
    console.error("AI Analysis Error:", error);
    return "Failed to generate analysis. Please try again later.";
  }
}
