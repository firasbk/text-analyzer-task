export type AnalysisMode = 'offline' | 'online';
export type AnalysisKind = 'vowels' | 'consonants';

export interface TextAnalysisInput {
  text: string;
  kind: AnalysisKind;
}

export interface ApiAnalyzeRequest {
  type: AnalysisKind;
  sentence: string;
}

export interface CountsPayload {
  counts: Record<string, number>; // lowercase letter -> count
}

export interface TextAnalysisResult {
  input: string; // original text
  kind: AnalysisKind;
  payload: CountsPayload;
  timestamp: string; // ISO string
  mode: AnalysisMode;
}
