
import { GoogleGenAI, Type } from "@google/genai";
import type { PromptResult, Language } from "../types";

const PROMPT_INSTRUCTIONS = {
  en: {
    system: `You are an expert prompt engineer. Your task is to analyze a user's input and perform two actions in English:
1.  **Refine Prompt**: Rewrite the user's input into a high-quality, structured, and detailed "master prompt". Do not change the core idea, but enhance it for clarity, specificity, and effectiveness for a generative AI model. Use techniques like adding context, defining the desired format, specifying tone, and including constraints.
2.  **Generate Suggestions**: Based on the original idea, provide three creative and innovative suggestions that explore different angles or applications of the user's concept. These should be distinct, actionable ideas.

Return the result as a JSON object, adhering strictly to the provided schema.`,
    user: (input: string) => `Here is my prompt idea: "${input}"`
  },
  es: {
    system: `Eres un ingeniero de prompts experto. Tu tarea es analizar la entrada de un usuario y realizar dos acciones en español:
1.  **Refinar Prompt**: Reescribe la entrada del usuario para convertirla en un "prompt maestro" de alta calidad, estructurado y detallado. No cambies la idea central, pero mejórala para obtener claridad, especificidad y efectividad para un modelo de IA generativa. Utiliza técnicas como añadir contexto, definir el formato deseado, especificar el tono e incluir restricciones.
2.  **Generar Sugerencias**: Basado en la idea original, proporciona tres sugerencias creativas e innovadoras que exploren diferentes ángulos o aplicaciones del concepto del usuario. Deben ser ideas distintas y accionables.

Devuelve el resultado como un objeto JSON, adhiriéndote estrictamente al esquema proporcionado.`,
    user: (input: string) => `Aquí está mi idea de prompt: "${input}"`
  }
};

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    refinedPrompt: {
      type: Type.STRING,
      description: "The improved and structured master prompt.",
    },
    creativeSuggestions: {
      type: Type.ARRAY,
      description: "An array of three creative suggestions based on the original prompt.",
      items: {
        type: Type.STRING,
      },
    },
  },
  required: ["refinedPrompt", "creativeSuggestions"],
};

export const enhancePrompt = async (userInput: string, language: Language): Promise<PromptResult> => {
  if (!process.env.API_KEY) {
    throw new Error("API key is missing. Please set the API_KEY environment variable.");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const instructions = PROMPT_INSTRUCTIONS[language];

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: instructions.user(userInput),
      config: {
        systemInstruction: instructions.system,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.7,
      },
    });

    const text = response.text.trim();
    const parsedResult = JSON.parse(text);

    if (
      !parsedResult.refinedPrompt ||
      !Array.isArray(parsedResult.creativeSuggestions)
    ) {
      throw new Error("Invalid response structure from API.");
    }
    
    return parsedResult as PromptResult;
  } catch (error) {
    console.error("Gemini API call failed:", error);
    throw new Error("Failed to get a response from the AI. Please try again.");
  }
};
