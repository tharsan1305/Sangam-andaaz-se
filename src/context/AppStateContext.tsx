import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import type { Recipe, TranscriptLine } from '../types/recipe';

export interface JobSessionMeta {
  recipeName: string;
  servings: number;
  transcriptReviewed: boolean;
  editedTranscript?: TranscriptLine[];
}

interface AppStateContextValue {
  jobSessions: Record<string, JobSessionMeta>;
  setJobSession: (jobId: string, partial: Partial<JobSessionMeta>) => void;
  markTranscriptReviewed: (jobId: string, editedTranscript?: TranscriptLine[]) => void;
  savedRecipes: Recipe[];
  setSavedRecipes: (recipes: Recipe[]) => void;
  upsertSavedRecipe: (recipe: Recipe) => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [jobSessions, setJobSessions] = useState<Record<string, JobSessionMeta>>({});
  const [savedRecipes, setSavedRecipes] = useState<Recipe[]>([]);

  const setJobSession = useCallback((jobId: string, partial: Partial<JobSessionMeta>) => {
    setJobSessions((prev) => {
      const existing = prev[jobId] ?? {
        recipeName: "Paati's Sambar",
        servings: 4,
        transcriptReviewed: false,
      };
      return {
        ...prev,
        [jobId]: { ...existing, ...partial },
      };
    });
  }, []);

  const markTranscriptReviewed = useCallback(
    (jobId: string, editedTranscript?: TranscriptLine[]) => {
      setJobSessions((prev) => {
        const existing = prev[jobId] ?? {
          recipeName: "Paati's Sambar",
          servings: 4,
          transcriptReviewed: false,
        };
        return {
          ...prev,
          [jobId]: {
            ...existing,
            transcriptReviewed: true,
            editedTranscript: editedTranscript ?? existing.editedTranscript,
          },
        };
      });
    },
    []
  );

  const upsertSavedRecipe = useCallback((recipe: Recipe) => {
    setSavedRecipes((prev) => {
      const idx = prev.findIndex((item) => item.id === recipe.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = recipe;
        return next;
      }
      return [recipe, ...prev];
    });
  }, []);

  return (
    <AppStateContext.Provider
      value={{
        jobSessions,
        setJobSession,
        markTranscriptReviewed,
        savedRecipes,
        setSavedRecipes,
        upsertSavedRecipe,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used inside AppStateProvider');
  }
  return ctx;
}
