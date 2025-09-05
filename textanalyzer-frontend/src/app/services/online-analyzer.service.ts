import { Injectable } from '@angular/core';
import { AnalysisKind, TextAnalysisInput, TextAnalysisResult } from '../models/analyzer.models';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class OnlineAnalyzerService {
  private baseUrl = environment.apiBaseUrl;

  async analyze(input: TextAnalysisInput): Promise<TextAnalysisResult> {
    const body = { type: input.kind, sentence: input.text } satisfies {
      type: AnalysisKind;
      sentence: string;
    };
    const res = await fetch(`${this.baseUrl}/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error(`Server error ${res.status}`);
    const data = (await res.json()) as { type: string; frequencies: Record<string, number> };
    return {
      input: input.text,
      kind: input.kind,
      payload: { counts: data.frequencies || {} },
      timestamp: new Date().toISOString(),
      mode: 'online',
    };
  }
}
