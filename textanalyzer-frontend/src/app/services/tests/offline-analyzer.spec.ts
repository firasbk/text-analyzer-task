import { describe, it, expect } from 'vitest';
import { OfflineAnalyzerService } from '../offline-analyzer.service';

describe('analyzeTextOffline (counts)', () => {
  it('counts vowels for a sentence', () => {
    const svc = new OfflineAnalyzerService();
    const input = { text: 'this is test', kind: 'vowels' as const };
    const r = svc.analyze(input, () => new Date('2020-01-01T00:00:00Z'));

    expect(r.kind).toBe('vowels');
    expect(r.mode).toBe('offline');
    expect(r.payload.counts['i']).toBe(2);
    expect(r.payload.counts['e']).toBe(1);
    expect(r.timestamp).toBe('2020-01-01T00:00:00.000Z');
  });

  it('counts consonants for a sentence', () => {
    const svc = new OfflineAnalyzerService();
    const input = { text: 'this is test', kind: 'consonants' as const };
    const r = svc.analyze(input);
    expect(r.kind).toBe('consonants');
    expect(r.payload.counts['t']).toBe(3);
    expect(r.payload.counts['s']).toBe(3);
    expect(r.payload.counts['h']).toBe(1);
  });
});
