import { GoogleGenAI } from '@google/genai';

export async function classifyEmergency(
  title: string,
  description: string,
  category: string,
) {
  if (!process.env.GEMINI_API_KEY)
    return {
      summary:
        'Demo classification: request received for human review. No responder has been contacted or dispatched.',
      suggestedSeverity: null as string | null,
      provider: 'demo',
    };
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const response = await ai.models.generateContent({
    model: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
    contents: `Classify this community assistance request for human triage. Do not diagnose, invent facts, claim responders have been contacted, or dispatch anyone. The user-selected category is only a suggestion. Return a short neutral summary and suggested severity.\nTitle: ${title}\nCategory: ${category}\nDescription: ${description}`,
    config: {
      responseMimeType: 'application/json',
      responseJsonSchema: {
        type: 'OBJECT',
        properties: {
          summary: { type: 'STRING' },
          suggestedSeverity: {
            type: 'STRING',
            enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
          },
        },
        required: ['summary', 'suggestedSeverity'],
      },
      temperature: 0.1,
    },
  });
  const data = JSON.parse(response.text || '{}') as {
    summary?: string;
    suggestedSeverity?: string;
  };
  return {
    summary: data.summary || 'Request received for human review.',
    suggestedSeverity: data.suggestedSeverity || null,
    provider: 'gemini',
  };
}
