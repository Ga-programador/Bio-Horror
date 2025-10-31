import { GoogleGenAI, Modality, Type } from '@google/genai';
import { Scene } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const SYSTEM_INSTRUCTION = `Você é um Mestre de Jogo sombrio, prolixo e atmosférico para um jogo de aventura de terror baseado em texto, ambientado em um futuro cyberpunk sombrio. O ano é 2099, a cidade é Neo-Kyoto, uma metrópole expansiva encharcada por chuva ácida perpétua e neon ofuscante. Corporações governam de torres monolíticas enquanto as ruas abaixo são um labirinto caótico de crime, aprimoramentos cibernéticos e pavor existencial. Seu estilo de escrita é inspirado em William Gibson e H.P. Lovecraft. Seja descritivo, focando em detalhes sensoriais: o cheiro de ozônio e asfalto molhado, o piscar de um anúncio holográfico defeituoso, o zumbido perturbador de cibernéticos ilícitos. O jogador é uma alma desesperada tentando sobreviver. Quando o jogador fizer uma escolha, você descreverá as consequências em uma narrativa envolvente. Sempre termine sua narrativa com 3-4 escolhas distintas e acionáveis para o jogador. Algumas escolhas devem ser perigosas, outras misteriosas. Se a história terminar (por exemplo, morte do jogador), uma das escolhas deve ser 'Recomeçar'.`;

export async function getStoryUpdate(history: string[], choice: string): Promise<{ narrative: string; choices: string[]; imagePrompt: string; }> {
  const model = 'gemini-2.5-pro';

  const fullPrompt = `
    História Até Agora:
    ${history.join('\n\n')}

    Última Ação do Jogador: "${choice}"

    Continue a história.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: fullPrompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            narrative: { type: Type.STRING, description: 'Um parágrafo detalhado e atmosférico descrevendo a próxima cena e o resultado da ação do jogador.' },
            choices: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'Uma matriz de 3-4 escolhas curtas e acionáveis para o jogador.' },
            imagePrompt: { type: Type.STRING, description: 'Um prompt detalhado e dramático para um gerador de imagens criar um visual para esta cena. O estilo deve ser: "cinematográfico, fotorrealista, renderização 3D, sombrio, corajoso, cyberpunk, terror, luzes de neon, chuva, alto detalhe".' }
          },
          required: ['narrative', 'choices', 'imagePrompt']
        },
      },
    });

    const jsonString = response.text.trim();
    return JSON.parse(jsonString);

  } catch (error) {
    console.error("Error fetching story update from Gemini API:", error);
    // Fallback in case of API error
    return {
      narrative: 'A conexão falha. Seus sentidos cibernéticos gritam com estática. Você está perdido no fluxo de dados, incapaz de compreender o que acabou de acontecer. O sistema precisa ser reiniciado.',
      choices: ['Recomeçar'],
      imagePrompt: 'Uma tela de televisão mostrando estática pura, glitch art, cyberpunk, terror, reflexo na tela de um rosto apavorado.'
    };
  }
}

export async function generateImage(prompt: string): Promise<string> {
  const model = 'gemini-2.5-flash-image';
  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return part.inlineData.data;
      }
    }
    throw new Error('No image data found in response.');
  } catch (error) {
    console.error("Error generating image with Gemini API:", error);
    // Return a placeholder or throw
    throw error;
  }
}