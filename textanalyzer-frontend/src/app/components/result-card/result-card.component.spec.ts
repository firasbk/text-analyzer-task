import { TestBed } from '@angular/core/testing';
import { ComponentFixture } from '@angular/core/testing';
import { ResultCardComponent } from './result-card.component';
import { TextAnalysisResult } from '../../models/analyzer.models';

describe('ResultCardComponent', () => {
  let fixture: ComponentFixture<ResultCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResultCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ResultCardComponent);
  });

  it('renders result details and lines', () => {
    const result: TextAnalysisResult = {
      input: 'Example',
      kind: 'vowels',
      payload: { counts: { a: 2, e: 2 } },
      timestamp: '2023-01-01T00:00:00.000Z',
      mode: 'offline',
    };
    fixture.componentInstance.result = result;
    fixture.componentInstance.index = 0;
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('.card-header')?.textContent).toContain('Offline');
    expect(host.querySelector('.card-header')?.textContent).toContain('Vowels');
    expect(host.querySelector('pre')?.textContent).toContain('Example');
    expect(host.querySelectorAll('li').length).toBe(2);

    // Snapshot of the rendered HTML for stability
    expect(host.innerHTML).toMatchSnapshot();
  });
});
