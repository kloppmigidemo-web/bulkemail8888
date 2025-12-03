
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // A bit of a trick to make it clear in the console if the key is missing.
  console.error("Gemini API key not found. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export async function generateEmailBody(prompt: string): Promise<string> {
  const fullPrompt = `
    Act as a professional marketing copywriter. Write an email based on the following instruction: "${prompt}".
    The email should be engaging and have a clear call to action.
    The output should be only the email body text in clean, well-formatted HTML. Do not include subject lines or preheaders.
    Use standard HTML tags like <p>, <strong>, <ul>, <li>, and <a>.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: fullPrompt,
    });
    
    if (response.text) {
      return response.text;
    } else {
        throw new Error("Received an empty response from Gemini API.");
    }
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to communicate with the Gemini API.");
  }
}
