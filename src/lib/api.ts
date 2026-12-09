import type {
  ClarifyRequest,
  ClarifyResponse,
  JobStatusResponse,
  ProcessJobRequest,
  ProcessJobResponse,
  Recipe,
  SaveRecipeResponse,
  TranscriptLine,
  UploadUrlRequest,
  UploadUrlResponse,
} from '../types/recipe';
import { mockApi } from './mockApi';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim() ?? '';
const USE_MOCK_ENV = (import.meta.env.VITE_USE_MOCK as string | undefined)?.trim() === 'true';

export const IS_MOCK_MODE = !API_BASE_URL || USE_MOCK_ENV;

function buildUrl(path: string): string {
  const base = API_BASE_URL.replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(buildUrl(path), {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
  });

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const data = (await response.json()) as { error?: string; message?: string };
      message = data.error || data.message || message;
    } catch {
      // Keep default status message
    }
    throw new Error(message);
  }

  return (await response.json()) as T;
}

export const api = {
  isMock: IS_MOCK_MODE,

  async getUploadUrl(req: UploadUrlRequest): Promise<UploadUrlResponse> {
    if (IS_MOCK_MODE) {
      return mockApi.getUploadUrl(req);
    }
    return requestJson<UploadUrlResponse>('/upload-url', {
      method: 'POST',
      body: JSON.stringify(req),
    });
  },

  async uploadAudio(uploadUrl: string, file: Blob | File, contentType: string): Promise<void> {
    if (IS_MOCK_MODE || uploadUrl.startsWith('mock://')) {
      return mockApi.uploadAudio(uploadUrl, file);
    }

    const response = await fetch(uploadUrl, {
      method: 'PUT',
      headers: {
        'Content-Type': contentType || 'audio/webm',
      },
      body: file,
    });

    if (!response.ok) {
      throw new Error(`Audio upload failed (${response.status}). Please try again.`);
    }
  },

  async startProcess(req: ProcessJobRequest): Promise<ProcessJobResponse> {
    if (IS_MOCK_MODE) {
      return mockApi.startProcess(req);
    }
    return requestJson<ProcessJobResponse>('/process', {
      method: 'POST',
      body: JSON.stringify(req),
    });
  },

  async getJobStatus(jobId: string): Promise<JobStatusResponse> {
    if (IS_MOCK_MODE) {
      return mockApi.getJobStatus(jobId);
    }
    return requestJson<JobStatusResponse>(`/status/${encodeURIComponent(jobId)}`);
  },

  async saveTranscriptDraft(jobId: string, transcript: TranscriptLine[]): Promise<void> {
    if (IS_MOCK_MODE) {
      return mockApi.updateMockTranscript(jobId, transcript);
    }
    // Optional backend hook if supported; ignore 404/405 gracefully if backend only uses local state
    try {
      await fetch(buildUrl(`/transcript/${encodeURIComponent(jobId)}`), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transcript }),
      });
    } catch {
      // Non-fatal: edited transcript is kept in React state
    }
  },

  async submitClarification(req: ClarifyRequest): Promise<ClarifyResponse> {
    if (IS_MOCK_MODE) {
      return mockApi.submitClarification(req);
    }
    return requestJson<ClarifyResponse>('/clarify', {
      method: 'POST',
      body: JSON.stringify(req),
    });
  },

  async getRecipe(id: string): Promise<Recipe> {
    if (IS_MOCK_MODE) {
      return mockApi.getRecipe(id);
    }
    return requestJson<Recipe>(`/recipe/${encodeURIComponent(id)}`);
  },

  async getRecipes(): Promise<Recipe[]> {
    if (IS_MOCK_MODE) {
      return mockApi.getRecipes();
    }
    return requestJson<Recipe[]>('/recipes');
  },

  async saveRecipe(recipe: Recipe): Promise<SaveRecipeResponse> {
    if (IS_MOCK_MODE) {
      return mockApi.saveRecipe(recipe);
    }
    return requestJson<SaveRecipeResponse>('/recipes', {
      method: 'POST',
      body: JSON.stringify(recipe),
    });
  },
};
