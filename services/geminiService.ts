import { GoogleGenAI, Type } from "@google/genai";
import { BrandConcept } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const modelName = 'gemini-3-flash-preview';

export const generateBrandConcept = async (tone: string): Promise<BrandConcept> => {
  if (!apiKey) {
    console.warn("API Key is missing. Returning mock data.");
    return {
      heading: "Elegance Redefined",
      body: "Velour & Vogue represents the pinnacle of modern luxury. Our identity is forged in the fires of minimalist design and maximum impact. We do not just create fashion; we curate moments of silence in a noisy world.",
      keywords: ["Luxury", "Silence", "Timeless"]
    };
  }

  try {
    const prompt = `Generate a high-end, abstract, and sophisticated brand identity description for a luxury fashion house named 'Velour & Vogue'. 
    The tone should be '${tone}'. 
    Return a JSON object with:
    - 'heading': A short, punchy 3-5 word headline.
    - 'body': A poetic paragraph description (max 80 words).
    - 'keywords': An array of 3 descriptive keywords.`;

    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            heading: { type: Type.STRING },
            body: { type: Type.STRING },
            keywords: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["heading", "body", "keywords"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response text");
    return JSON.parse(text) as BrandConcept;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      heading: "The Art of Being",
      body: "In a world of noise, we choose the whisper. Velour & Vogue is an exploration of texture, form, and the empty space between.",
      keywords: ["Minimal", "Texture", "Form"]
    };
  }
};