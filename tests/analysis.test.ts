import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { analyzeContent, assessUrlSyntax } from '../lib/analysis';

beforeEach(() => {
  delete process.env.GEMINI_API_KEY;
});
afterEach(() => {
  delete process.env.GEMINI_API_KEY;
});

describe('ShieldAI demo analysis', () => {
  it('returns a cautious demo assessment when Gemini is not configured', async () => {
    const result = await analyzeContent({
      kind: 'MESSAGE',
      content: 'Hello, your appointment is tomorrow.',
      privacyConsent: true,
    });
    expect(result.provider).toBe('demo');
    expect(result.result.riskScore).toBeGreaterThanOrEqual(0);
    expect(result.result.riskScore).toBeLessThanOrEqual(100);
    expect(result.result.summary).toContain('demonstration');
  });

  it('flags requests for one-time codes and upfront job fees', async () => {
    const result = await analyzeContent({
      kind: 'JOB',
      content:
        'Urgent! Pay a registration fee today and send your OTP to confirm the job.',
      privacyConsent: true,
    });
    expect(
      result.result.redFlags.some((flag) =>
        flag.title.includes('Sensitive information'),
      ),
    ).toBe(true);
    expect(
      result.result.redFlags.some((flag) =>
        flag.title.includes('Upfront payment'),
      ),
    ).toBe(true);
    expect(result.result.riskLevel).toBe('HIGH');
  });

  it('accepts an HTTPS URL as syntactically valid without claiming it is safe', () => {
    const result = assessUrlSyntax('https://example.com/account');
    expect(result.valid).toBe(true);
    expect(result.note).toContain('does not establish');
  });

  it('rejects malformed and unsupported URL input', () => {
    expect(assessUrlSyntax('not a url').valid).toBe(false);
    expect(assessUrlSyntax('ftp://example.com').valid).toBe(false);
  });
});
