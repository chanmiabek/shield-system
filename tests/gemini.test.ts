import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { generateContent } = vi.hoisted(() => ({
  generateContent: vi.fn(),
}));

vi.mock('@google/genai', () => ({
  GoogleGenAI: class {
    models = { generateContent };

    constructor(options: {
      apiKey: string;
      httpOptions?: {
        timeout?: number;
        retryOptions?: { attempts?: number };
      };
    }) {
      if (!options.apiKey) throw new Error('Gemini API key is required.');
    }
  },
}));

import { analyzeContent } from '../lib/analysis';
import { classifyEmergency } from '../lib/emergency';

beforeEach(() => {
  process.env.GEMINI_API_KEY = 'test-key';
  generateContent.mockReset();
});

afterEach(() => {
  delete process.env.GEMINI_API_KEY;
});

describe('Gemini integrations', () => {
  it('validates digital-safety output and derives risk band from the score', async () => {
    generateContent.mockResolvedValueOnce({
      text: JSON.stringify({
        riskScore: 82,
        riskLevel: 'LOW',
        headline: 'Review carefully',
        summary: 'A payment request needs independent verification.',
        redFlags: [],
        safeActions: ['Contact the organization independently.'],
        evidenceNotes: ['Only the submitted text was reviewed.'],
        verificationNeeded: ['Verify the sender independently.'],
      }),
    });

    const response = await analyzeContent({
      kind: 'MESSAGE',
      content: 'Please pay a fee to confirm your offer.',
      privacyConsent: true,
    });

    expect(response.provider).toBe('gemini');
    expect(response.result.riskLevel).toBe('HIGH');
    expect(response.result.riskScore).toBe(82);
    expect(generateContent).toHaveBeenCalledOnce();
  });

  it('rejects malformed or schema-invalid digital-safety output', async () => {
    generateContent.mockResolvedValueOnce({ text: '{"riskScore":500}' });

    await expect(
      analyzeContent({
        kind: 'MESSAGE',
        content: 'Review this message.',
        privacyConsent: true,
      }),
    ).rejects.toThrow('unreadable response');
  });

  it('explains provider HTTP failures without returning raw provider details', async () => {
    generateContent.mockRejectedValueOnce(
      Object.assign(new Error('private upstream response'), { status: 503 }),
    );

    await expect(
      analyzeContent({
        kind: 'MESSAGE',
        content: 'Review this message.',
        privacyConsent: true,
      }),
    ).rejects.toThrow('Gemini is temporarily unavailable (HTTP 503)');
  });

  it('validates Gemini severity before returning HewaHelp triage', async () => {
    generateContent.mockResolvedValueOnce({
      text: JSON.stringify({
        summary: 'Request requires prompt human review.',
        suggestedSeverity: 'HIGH',
      }),
    });

    const response = await classifyEmergency(
      'Need urgent assistance',
      'The family needs safe shelter today.',
      'Shelter',
    );

    expect(response.provider).toBe('gemini');
    expect(response.suggestedSeverity).toBe('HIGH');
    expect(response.summary).toBe('Request requires prompt human review.');
  });

  it('rejects malformed HewaHelp triage output', async () => {
    generateContent.mockResolvedValueOnce({
      text: '{"summary":"Review needed","suggestedSeverity":"URGENT"}',
    });

    await expect(
      classifyEmergency(
        'Need help today',
        'A family needs support today.',
        'Other',
      ),
    ).rejects.toThrow();
  });
});
