
import { GoogleGenAI } from "@google/genai";
import { Earning } from "../types";

export const getFinancialInsights = async (earnings: Earning[]): Promise<string> => {
  if (earnings.length === 0) return "Add some earnings to get AI-powered insights!";

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const modelName = 'gemini-3-flash-preview';
  
  const context = earnings.map(e => `Amount: ${e.amount}, Date: ${e.date}, Note: ${e.note}`).join('\n');
  
  const prompt = `
    I am a freelancer. Here are my recent earnings:
    ${context}
    
    Based on this data, please provide:
    1. A short summary of my performance.
    2. One piece of actionable advice to improve my income or manage my cash flow.
    3. Identify any seasonal trends if visible.
    
    Keep the response concise (max 150 words) and encouraging.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
    });
    return response.text || "Could not generate insights at this time.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The financial analyst is currently offline. Please try again later.";
  }
};
