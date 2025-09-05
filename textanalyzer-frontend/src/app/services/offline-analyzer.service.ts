import { Injectable } from '@angular/core';
import { CountsPayload, TextAnalysisInput, TextAnalysisResult } from '../models/analyzer.models';

@Injectable({ providedIn: 'root' })
export class OfflineAnalyzerService {
  analyze(input: TextAnalysisInput, now: () => Date = () => new Date()): TextAnalysisResult {
    const text = (input.text ?? '').toString();
    const kind = input.kind;
    const counts: Record<string, number> = {};
    const VOWELS = new Set(['a', 'e', 'i', 'o', 'u']);
    const LETTER_RE = /[a-z]/i;

    for (const ch of text.toLowerCase()) {
      if (!LETTER_RE.test(ch)) continue;
      const isVowel = VOWELS.has(ch);
      if ((kind === 'vowels' && isVowel) || (kind === 'consonants' && !isVowel)) {
        counts[ch] = (counts[ch] ?? 0) + 1;
      }
    }

    const payload: CountsPayload = { counts };
    return {
      input: text,
      kind,
      payload,
      timestamp: now().toISOString(),
      mode: 'offline',
    };
  }
}
