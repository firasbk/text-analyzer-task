import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AnalyzerService } from '../../services/analyzer.service';
import { AnalysisKind, AnalysisMode } from '../../models/analyzer.models';
import { ResultCardComponent } from '../result-card/result-card.component';
import template from './analyzer.component.html?raw';

@Component({
  selector: 'app-analyzer',
  standalone: true,
  imports: [CommonModule, FormsModule, ResultCardComponent],
  template,
})
export class AnalyzerComponent {
  private service = inject(AnalyzerService);

  text = '';
  kind: AnalysisKind = 'vowels';
  online = false;
  busy = false;
  errorMessage: string | null = null;
  results$ = this.service.results$;

  async analyze(): Promise<void> {
    if (!this.text.trim() || this.busy) return;
    this.busy = true;
    this.errorMessage = null;
    try {
      const mode: AnalysisMode = this.online ? 'online' : 'offline';
      const result = await this.service.analyze({ text: this.text, kind: this.kind }, mode);
      this.service.addResult(result);
    } catch (err) {
      console.error(err);
      this.errorMessage = (err as Error).message || 'Request failed';
    } finally {
      this.busy = false;
    }
  }

  clearInput(): void {
    this.text = '';
  }

  clearHistory(): void {
    this.service.clearHistory();
  }

  keyValue(obj: Record<string, number>): { key: string; value: number }[] {
    return Object.keys(obj || {})
      .sort((a, b) => a.localeCompare(b))
      .map((k) => ({ key: k, value: obj[k]! }));
  }

  renderLine(letter: string, count: number): string {
    const upper = (letter || '').toUpperCase();
    const plural = count === 1 ? 'time' : 'times';
    return `The letter ${upper} appears ${count} ${plural} in your text.`;
  }

  // keyValue and renderLine helpers retained for compatibility if needed elsewhere
}
