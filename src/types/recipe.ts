export type JobStage =
  | 'uploading'
  | 'transcribing'
  | 'understanding'
  | 'converting'
  | 'needs_clarification'
  | 'done'
  | 'error';

export interface TranscriptLine {
  ta: string;
  en: string;
}

export interface ClarificationPrompt {
  id: string;
  question: string;
  options: string[];
}

export interface UploadUrlRequest {
  filename: string;
  contentType: string;
}

export interface UploadUrlResponse {
  uploadUrl: string;
  audioKey: string;
  jobId: string;
}

export interface ProcessJobRequest {
  jobId: string;
  audioKey: string;
  recipeName: string;
  servings: number;
}

export interface ProcessJobResponse {
  jobId: string;
}

export interface JobStatusResponse {
  stage: JobStage;
  transcript?: TranscriptLine[];
  clarification?: ClarificationPrompt;
  recipeId?: string;
  error?: string;
}

export interface ClarifyRequest {
  jobId: string;
  clarificationId: string;
  answer: string;
}

export interface ClarifyResponse {
  ok: boolean;
}

export interface Ingredient {
  name: string;
  grams?: number;
  gramsMin?: number;
  gramsMax?: number;
  unit?: string;
  originalPhrase: string;
}

export interface Recipe {
  id: string;
  name: string;
  servings: number;
  createdAt: string;
  photoUrl?: string;
  audioUrl?: string;
  ingredients: Ingredient[];
  steps: string[];
}

export interface SaveRecipeResponse {
  id: string;
}
