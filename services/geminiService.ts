import { GoogleGenAI } from "@google/genai";

// The API key is expected to be set in the environment variables.
// The main App component will handle API errors if the key is missing or invalid.
const ai = new GoogleGenAI({ apiKey: "AIzaSyD7kvPcIbAE28oQj9wbohXj7fLfK94Tb5E" });

export async function generateGamePitch(gameIdea: string): Promise<string> {
  const prompt = `Expand the following game idea into a detailed game pitch document. Be creative and thorough. Include sections for: Story/Synopsis, Core Gameplay Mechanics, Target Audience, and Unique Selling Points. Game Idea: "${gameIdea}"`;
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
  });

  return response.text;
}

export async function generateImages(prompt: string): Promise<string[]> {
  const response = await ai.models.generateImages({
    model: 'imagen-4.0-generate-001',
    prompt,
    config: {
      numberOfImages: 4,
      outputMimeType: 'image/jpeg',
      aspectRatio: '4:3',
    },
  });

  return response.generatedImages.map(img => `data:image/jpeg;base64,${img.image.imageBytes}`);
}

export async function generateCharacterNarrative(gamePitch: string): Promise<string> {
  const prompt = `Based on the following game pitch, write a short, compelling narrative background story (2-3 paragraphs) for one of the main characters. The story should be evocative and hint at larger conflicts or mysteries. Pitch: "${gamePitch}"`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
  });
  
  return response.text;
}