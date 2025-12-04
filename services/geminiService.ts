import { GoogleGenAI, Type } from "@google/genai";
import { Player, RankingAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getRankingAnalysis = async (players: Player[]): Promise<RankingAnalysis> => {
  if (players.length === 0) {
    return {
      summary: "No hay jugadores todavía. ¡Añade algunos para empezar la competición!",
      mvpComment: "",
      encouragement: ""
    };
  }

  // Prepare a lightweight context for the model
  const leaderboardString = players
    .map((p, i) => `${i + 1}. ${p.name} (${p.score} pts)`)
    .join('\n');

  const prompt = `
    Analiza la siguiente tabla de clasificación (ranking) de un juego o competición:
    
    ${leaderboardString}

    Actúa como un comentarista deportivo energético y divertido.
    Devuelve la respuesta en formato JSON estricto con los siguientes campos:
    - "summary": Un resumen general de 2-3 frases sobre el estado de la competición.
    - "mvpComment": Un comentario elogiando al líder (primer lugar).
    - "encouragement": Un comentario divertido y motivador para la persona en último lugar.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            mvpComment: { type: Type.STRING },
            encouragement: { type: Type.STRING },
          },
          required: ["summary", "mvpComment", "encouragement"]
        }
      }
    });

    const text = response.text;
    if (!text) {
        throw new Error("No response text from Gemini");
    }
    
    return JSON.parse(text) as RankingAnalysis;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw error;
  }
};
