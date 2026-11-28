import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  classifyEmergency,
  parseEmergencyClassification,
} from '../lib/emergency';

beforeEach(() => {
  delete process.env.GEMINI_API_KEY;
});

afterEach(() => {
  delete process.env.GEMINI_API_KEY;
});

describe('HewaHelp triage', () => {
  it('uses a clearly labeled demo result when Gemini is not configured', async () => {
    const result = await classifyEmergency(
      'Need food assistance',
      'Our household needs food supplies this week.',
      'Food',
    );

    expect(result.provider).toBe('demo');
    expect(result.suggestedSeverity).toBeNull();
    expect(result.summary).toContain('No responder has been contacted');
  });

  it('validates Gemini output before using the suggested severity', () => {
    expect(
      parseEmergencyClassification(
        '{"summary":"Request for human review.","suggestedSeverity":"HIGH"}',
      ),
    ).toEqual({
      summary: 'Request for human review.',
      suggestedSeverity: 'HIGH',
    });
  });

  it('rejects invalid severity, empty summaries, and malformed JSON', () => {
    expect(() =>
      parseEmergencyClassification(
        '{"summary":"Review needed","suggestedSeverity":"UNKNOWN"}',
      ),
    ).toThrow();
    expect(() =>
      parseEmergencyClassification(
        '{"summary":"","suggestedSeverity":"LOW"}',
      ),
    ).toThrow();
    expect(() => parseEmergencyClassification('not json')).toThrow();
  });
});
