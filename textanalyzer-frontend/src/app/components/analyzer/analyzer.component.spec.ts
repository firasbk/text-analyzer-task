import { TestBed } from '@angular/core/testing';
import { ComponentFixture } from '@angular/core/testing';
import { BehaviorSubject } from 'rxjs';
import { AnalyzerComponent } from './analyzer.component';
import { AnalyzerService } from '../../services/analyzer.service';
import { TextAnalysisResult } from '../../models/analyzer.models';
import { ResultCardComponent } from '../result-card/result-card.component';
import { vi } from 'vitest';

describe('AnalyzerComponent', () => {
  let fixture: ComponentFixture<AnalyzerComponent>;
  let host: HTMLElement;

  const results$ = new BehaviorSubject<TextAnalysisResult[]>([]);
  const mockService = {
    results$: results$.asObservable(),
    analyze: vi.fn(async (input: { text: string; kind: any }, mode: any) => {
      return {
        input: input.text,
        kind: input.kind,
        payload: { counts: { a: 1 } },
        timestamp: new Date('2023-01-01T00:00:00.000Z').toISOString(),
        mode,
      } as TextAnalysisResult;
    }),
    addResult: vi.fn((r: TextAnalysisResult) => {
      results$.next([r, ...results$.value]);
    }),
    clearHistory: vi.fn(() => results$.next([])),
  } as unknown as AnalyzerService;

  beforeEach(async () => {
    results$.next([]);
    await TestBed.configureTestingModule({
      imports: [AnalyzerComponent, ResultCardComponent],
      providers: [{ provide: AnalyzerService, useValue: mockService }],
    }).compileComponents();

    fixture = TestBed.createComponent(AnalyzerComponent);
    host = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  it('disables clear history when empty', () => {
    const btn = host.querySelector('button.btn-outline-danger') as HTMLButtonElement;
    expect(btn).toBeTruthy();
    expect(btn.disabled).toBe(true);
  });

  it('renders results pushed from service', async () => {
    const sample: TextAnalysisResult = {
      input: 'abc',
      kind: 'vowels',
      payload: { counts: { a: 1 } },
      timestamp: '2023-01-01T00:00:00.000Z',
      mode: 'offline',
    };
    results$.next([sample]);
    fixture.detectChanges();

    // Should render one result card
    const cards = host.querySelectorAll('app-result-card');
    expect(cards.length).toBe(1);
  });

  it('calls service.analyze and addResult on analyze()', async () => {
    const comp = fixture.componentInstance;
    comp.text = 'hello';
    comp.kind = 'vowels';
    comp.online = false;
    await comp.analyze();
    fixture.detectChanges();
    expect((mockService as any).analyze).toHaveBeenCalledTimes(1);
    // addResult should have been called and results updated
    expect((mockService as any).addResult).toHaveBeenCalledTimes(1);
    expect(results$.value.length).toBe(1);

    // Snapshot a slice of DOM to ensure stable render
    expect(host.querySelector('[data-testid="results"]')?.innerHTML).toMatchSnapshot();
  });
});
