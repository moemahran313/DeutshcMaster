
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { VocabItem } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateVocabBatch = async (category: string, count: number): Promise<VocabItem[]> => {
  const prompt = `Generate a batch of ${count} German vocabulary words in the category "${category}".
  For each word, follow these strict rules:
  1. Use the "Keyword Method" mnemonic: Find an English word that sounds like the German word.
  2. Create a RIDICULOUS, ABSURD, and EXAGGERATED visual scene connecting that sound-alike word to the English meaning.
  3. The more emotional, humorous, or bizarre, the better.
  4. Provide a simple phonetic pronunciation guide.
  5. Create a mini 1-sentence story scene.

  Return the data in a structured JSON format.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          vocabulary: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                word: { type: Type.STRING },
                meaning: { type: Type.STRING },
                pronunciation: { type: Type.STRING },
                mnemonic: { type: Type.STRING },
                scene: { type: Type.STRING },
                category: { type: Type.STRING }
              },
              required: ["id", "word", "meaning", "pronunciation", "mnemonic", "scene", "category"]
            }
          }
        },
        required: ["vocabulary"]
      }
    }
  });

  try {
    const data = JSON.parse(response.text);
    return data.vocabulary.map((item: any) => ({
      ...item,
      mastery: 0
    }));
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    return [];
  }
};

export const generateSpeech = async (text: string): Promise<string | undefined> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `Say clearly in German: ${text}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    return base64Audio;
  } catch (error) {
    console.error("TTS Generation failed:", error);
    return undefined;
  }
};
