import { GoogleGenAI } from "@google/genai";
import { Inquiry } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = 'gemini-2.5-flash';

export const generateItinerary = async (inquiry: Inquiry): Promise<string> => {
  try {
    const prompt = `
      Act as a senior luxury travel agent. Create a preliminary 3-day travel itinerary proposal based on the following inquiry:
      
      Client Name: ${inquiry.name}
      Destination: ${inquiry.destination}
      Budget: ${inquiry.budget}
      Travel Date: ${inquiry.travelDate}
      Notes: ${inquiry.message}
      
      Format the response in clean Markdown. Include a welcoming introduction and a closing statement.
      Keep it professional, exciting, and personalized.
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 } // Disable thinking for faster response on simple itinerary
      }
    });

    return response.text || "Could not generate itinerary.";
  } catch (error) {
    console.error("Error generating itinerary:", error);
    return "Error generating AI itinerary. Please check your API key.";
  }
};

export const analyzeInquiryIntent = async (message: string): Promise<{ sentiment: string; priority: string; summary: string }> => {
  try {
    const prompt = `
      Analyze the following travel inquiry message: "${message}"
      
      Return a JSON object with:
      1. sentiment: (Positive, Neutral, Negative)
      2. priority: (High, Medium, Low) - based on urgency or budget keywords
      3. summary: A 10-word summary of what they want.
    `;

    // Using JSON mode logic implicitly by asking for JSON structure, 
    // but sticking to text parsing for robustness if schema isn't strictly defined in types yet.
    // However, for this example, we will parse the text.
    
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text || "{}";
    return JSON.parse(text);
  } catch (error) {
    console.error("Error analyzing intent:", error);
    return { sentiment: "Neutral", priority: "Medium", summary: "Analysis failed" };
  }
};