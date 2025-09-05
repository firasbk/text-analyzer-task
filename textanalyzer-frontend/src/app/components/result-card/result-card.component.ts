import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TextAnalysisResult } from '../../models/analyzer.models';
import template from './result-card.component.html?raw';

@Component({
  selector: 'app-result-card',
  standalone: true,
  imports: [CommonModule],
  template,
})
export class ResultCardComponent {
  @Input({ required: true }) result!: TextAnalysisResult;
  @Input({ required: true }) index!: number;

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
}
