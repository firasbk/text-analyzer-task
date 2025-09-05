import { Injectable, inject } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { AnalysisMode, TextAnalysisInput, TextAnalysisResult } from '../models/analyzer.models';
import { OnlineAnalyzerService } from './online-analyzer.service';
import { OfflineAnalyzerService } from './offline-analyzer.service';

@Injectable({ providedIn: 'root' })
export class AnalyzerService {
  private online = inject(OnlineAnalyzerService);
  private offline = inject(OfflineAnalyzerService);

  constructor() {
    this.loadFromStorage();
  }

  // History state (BehaviorSubject + versioned, capped persistence)
  private readonly STORAGE_KEY = 'analysisHistory';
  private readonly STORAGE_VERSION = 1;
  private readonly HISTORY_LIMIT = 50;
  private readonly resultsSubject = new BehaviorSubject<TextAnalysisResult[]>([]);
  readonly results$ = this.resultsSubject.asObservable();

  async analyze(input: TextAnalysisInput, mode: AnalysisMode): Promise<TextAnalysisResult> {
    return mode === 'online' ? this.online.analyze(input) : this.offline.analyze(input);
  }

  // History API
  addResult(result: TextAnalysisResult): void {
    const current = this.resultsSubject.value ?? [];
    const next = [result, ...current].slice(0, this.HISTORY_LIMIT);
    this.resultsSubject.next(next);
    this.persist();
  }

  clearHistory(): void {
    this.resultsSubject.next([]);
    this.persist();
  }

  private loadFromStorage(): void {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      let items: unknown;
      if (Array.isArray(parsed)) {
        items = parsed;
      } else if (parsed && typeof parsed === 'object' && 'items' in parsed) {
        items = (parsed as any).items;
      }
      if (Array.isArray(items)) {
        const cleaned = (items as any[]).filter((x) => x && x.payload && x.payload.counts);
        this.resultsSubject.next(cleaned.slice(0, this.HISTORY_LIMIT));
      }
    } catch {
      // ignore malformed data
    }
  }

  private persist(): void {
    try {
      const payload = {
        version: this.STORAGE_VERSION,
        items: this.resultsSubject.value ?? [],
      };
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore quota errors
    }
  }
}
