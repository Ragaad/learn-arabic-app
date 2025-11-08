import { GoogleGenAI, Type, Modality } from "@google/genai";
import { GeminiWord } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY is not set in environment variables. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const wordSchema = {
  type: Type.OBJECT,
  properties: {
    word: {
      type: Type.STRING,
      description: 'The Arabic word that starts with the given letter. It MUST include all necessary diacritics (Tashkeel).',
    },
    translation: {
      type: Type.STRING,
      description: 'The English translation of the Arabic word.',
    },
    sentence: {
      type: Type.STRING,
      description: 'A simple example sentence in Arabic using the word (with Tashkeel), suitable for a 6-year-old child.',
    },
    imagePrompt: {
        type: Type.STRING,
        description: 'A simple, SFW, English prompt for an image generation model to create a cute, friendly, cartoon-style image for the word. Example: "A cute, smiling cartoon lion."'
    }
  },
  required: ['word', 'translation', 'sentence', 'imagePrompt'],
};


export const askAboutLetter = async (letter: string): Promise<GeminiWord[]> => {
  try {
    const prompt = `You are a friendly assistant for a 6-year-old child learning Arabic. 
    Provide three simple, common, and different Arabic words that start with the letter '${letter}'.
    For each word, provide its English translation, a simple example sentence, and a prompt for an image generation model.
    The Arabic words and sentences must include all necessary diacritics (Tashkeel) for correct pronunciation.`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: wordSchema,
            },
        }
    });

    const jsonText = response.text.trim();
    const words = JSON.parse(jsonText);
    return words;
  } catch (error) {
    console.error("Error calling Gemini API for words:", error);
    throw new Error("Failed to get a response from the AI assistant.");
  }
};

export const askForOneNewWord = async (letter: string, existingWords: string[]): Promise<GeminiWord> => {
    try {
        const prompt = `You are a friendly assistant for a 6-year-old child learning Arabic. 
        Provide one new, simple, and common Arabic word that starts with the letter '${letter}'.
        The word must be different from these words: ${existingWords.join(', ')}.
        For the word, provide its English translation, a simple example sentence, and a prompt for an image generation model.
        The Arabic word and sentence must include all necessary diacritics (Tashkeel) for correct pronunciation.`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: wordSchema
            }
        });

        const jsonText = response.text.trim();
        const word = JSON.parse(jsonText);
        return word;
    } catch (error) {
        console.error("Error calling Gemini API for a new word:", error);
        throw new Error("Failed to get a new word from the AI assistant.");
    }
};


export const generateImageForWord = async (prompt: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [{ text: prompt }],
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });

        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                const base64ImageBytes: string = part.inlineData.data;
                return `data:image/png;base64,${base64ImageBytes}`;
            }
        }
        throw new Error("No image data found in the response.");

    } catch (error) {
        console.error("Error calling Gemini API for image generation:", error);
        throw new Error("Failed to generate an image.");
    }
};

export const generateSpeechForWord = async (text: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-preview-tts",
            contents: [{ parts: [{ text: `Say it clearly for a child: ${text}` }] }],
            config: {
                responseModalities: [Modality.AUDIO],
                speechConfig: {
                    voiceConfig: {
                      prebuiltVoiceConfig: { voiceName: 'Kore' }, // A clear, friendly voice
                    },
                },
            },
        });
        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (!base64Audio) {
            throw new Error("No audio data found in the response.");
        }
        return base64Audio;
    } catch (error) {
        console.error("Error calling Gemini API for speech generation:", error);
        throw new Error("Failed to generate speech.");
    }
};
