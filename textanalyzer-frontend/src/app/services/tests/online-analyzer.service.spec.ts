import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { OnlineAnalyzerService } from '../online-analyzer.service';

describe('OnlineAnalyzerService', () => {
  const svc = new OnlineAnalyzerService();
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    (globalThis as any).fetch = originalFetch as any;
  });

  it('posts to /api/analyze and maps response', async () => {
    const frequencies = { a: 2, b: 1 };
    const mockJson = vi.fn().mockResolvedValue({ type: 'vowels', frequencies });
    const mockResp = { ok: true, status: 200, json: mockJson } as any;
    const mockFetch = vi.fn().mockResolvedValue(mockResp);
    (globalThis as any).fetch = mockFetch;

    const input = { text: 'abba', kind: 'vowels' as const };
    const result = await svc.analyze(input);

    expect(mockFetch).toHaveBeenCalledTimes(1);
    const [url, init] = mockFetch.mock.calls[0];
    expect(url).toBe('/api/analyze');
    expect(init.method).toBe('POST');
    expect(result.mode).toBe('online');
    expect(result.kind).toBe('vowels');
    expect(result.payload.counts).toEqual(frequencies);
    expect(typeof result.timestamp).toBe('string');
  });

  it('throws on non-ok responses', async () => {
    const mockResp = { ok: false, status: 500, json: vi.fn() } as any;
    const mockFetch = vi.fn().mockResolvedValue(mockResp);
    (globalThis as any).fetch = mockFetch;

    const input = { text: 'hi', kind: 'consonants' as const };
    await expect(svc.analyze(input)).rejects.toThrow('Server error 500');
  });
});
