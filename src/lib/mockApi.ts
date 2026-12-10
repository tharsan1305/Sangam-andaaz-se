import { KONGU_RECIPES } from '../data/konguHeritage';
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

interface MockJobState {
  jobId: string;
  recipeName: string;
  servings: number;
  startedAt: number;
  clarifiedAt?: number;
  handAnswer?: string;
  recipeId: string;
  transcript: TranscriptLine[];
}

const SAMPLE_TRANSCRIPT: TranscriptLine[] = [
  {
    ta: 'Mothalla oru kai paruppu eduthukonga, nalla kazhuvi cooker la podunga.',
    en: 'First take one handful of toor dal, wash it well, and put it in the pressure cooker.',
  },
  {
    ta: 'Adhula konjam manjal podi pottu moonu whistle vittu edunga.',
    en: 'Add a little turmeric powder to it and cook for three whistles.',
  },
  {
    ta: 'Oru elumichai alavu puli eduthu thanni la karachu vechukonga.',
    en: 'Take a lemon-sized ball of tamarind and soak it in water to extract the juice.',
  },
  {
    ta: 'Murungakkai, chinna vengayam, carrot ellam oru bowl cut panni pottu nalla kothikka vidunga.',
    en: 'Chop drumstick, shallots, and carrot (about one bowl) and let them boil well in the tamarind water.',
  },
  {
    ta: 'Rendu spoon sambar podi, thevaiyana alavu uppu pottu, vendha paruppa serunga.',
    en: 'Add two spoons of sambar powder, salt as needed, and stir in the cooked dal.',
  },
  {
    ta: 'Kadugu, karuveppilai, perungayam thalichu kottuna Paati sambar ready.',
    en: 'Finish with a tempering of mustard seeds, curry leaves, and hing — Paati’s sambar is ready.',
  },
];

const SAVED_RECIPES_STORAGE_KEY = 'andaaz_se_saved_recipes_v1';

const mockJobs = new Map<string, MockJobState>();
const mockRecipes = new Map<string, Recipe>();
let savedBookRecipes: Recipe[] = loadInitialSavedRecipes();

function loadInitialSavedRecipes(): Recipe[] {
  try {
    const raw = window.localStorage.getItem(SAVED_RECIPES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as Recipe[]) : [];
  } catch {
    return [];
  }
}

function persistSavedRecipes(recipes: Recipe[]) {
  try {
    window.localStorage.setItem(SAVED_RECIPES_STORAGE_KEY, JSON.stringify(recipes));
  } catch {
    // Ignore storage errors; React state + in-memory list remain intact.
  }
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function buildSambarRecipe(
  recipeId: string,
  name: string,
  servings: number,
  handAnswer?: string
): Recipe {
  const answerLower = (handAnswer ?? 'medium').toLowerCase();
  let dalGrams = 60;
  let dalMin = 55;
  let dalMax = 65;

  if (answerLower.includes('small')) {
    dalGrams = 50;
    dalMin = 45;
    dalMax = 55;
  } else if (answerLower.includes('large')) {
    dalGrams = 75;
    dalMin = 70;
    dalMax = 80;
  }

  return {
    id: recipeId,
    name: name.trim() || "Paati's Sambar",
    servings: servings > 0 ? servings : 4,
    createdAt: new Date().toISOString(),
    ingredients: [
      {
        name: 'Toor dal (split pigeon peas)',
        grams: dalGrams,
        gramsMin: dalMin,
        gramsMax: dalMax,
        unit: 'g',
        originalPhrase: 'oru kai',
      },
      {
        name: 'Tamarind (deseeded)',
        grams: 15,
        gramsMin: 12,
        gramsMax: 18,
        unit: 'g',
        originalPhrase: 'lemon size',
      },
      {
        name: 'Salt',
        grams: 5,
        unit: 'g',
        originalPhrase: 'thevaiyana',
      },
      {
        name: 'Turmeric powder',
        grams: 2,
        gramsMin: 1.5,
        gramsMax: 2.5,
        unit: 'g',
        originalPhrase: 'konjam manjal podi',
      },
      {
        name: 'Sambar powder',
        grams: 18,
        gramsMin: 15,
        gramsMax: 20,
        unit: 'g',
        originalPhrase: 'rendu spoon',
      },
      {
        name: 'Mixed vegetables (drumstick, shallots, carrot)',
        grams: 250,
        gramsMin: 220,
        gramsMax: 280,
        unit: 'g',
        originalPhrase: 'oru bowl',
      },
    ],
    steps: [
      'Rinse the toor dal thoroughly in cold water until the water runs mostly clear, then pressure cook with turmeric powder and 2.5 cups of water for 3 whistles until soft and mashable.',
      'Soak the lemon-sized tamarind in warm water for 10 minutes, squeeze gently, and strain to extract 1.5 cups of rich tamarind water.',
      'In a heavy pot, simmer the chopped drumstick, shallots, and carrot in the tamarind extract with salt for 8–10 minutes until the raw smell fades and vegetables turn tender.',
      'Stir in the sambar powder and let it bubble for 3 minutes on medium heat so the spices bloom.',
      'Mash the cooked toor dal smooth, add it to the pot with a splash of hot water to reach a pouring consistency, and simmer gently for 5 minutes.',
      'Temper mustard seeds, curry leaves, and a pinch of hing in hot gingelly oil or ghee, pour sizzling over the sambar, and serve warm with steamed rice.',
    ],
  };
}

// Seed default demo recipe for direct /recipe/demo-sambar visits
mockRecipes.set('demo-sambar', buildSambarRecipe('demo-sambar', "Paati's Sambar", 4));

// Seed Kongu & Kovil heritage recipes for direct /recipe/:id visits
for (const konguRecipe of KONGU_RECIPES) {
  mockRecipes.set(konguRecipe.id, konguRecipe);
}

export const mockApi = {
  async getUploadUrl(req: UploadUrlRequest): Promise<UploadUrlResponse> {
    await delay(350);
    const id = `job-${Date.now().toString(36)}`;
    return {
      uploadUrl: `mock://s3-upload/${id}/${encodeURIComponent(req.filename)}`,
      audioKey: `uploads/${id}/${req.filename}`,
      jobId: id,
    };
  },

  async uploadAudio(_uploadUrl: string, _file: Blob | File): Promise<void> {
    await delay(650);
  },

  async startProcess(req: ProcessJobRequest): Promise<ProcessJobResponse> {
    await delay(300);
    const recipeId = `recipe-${req.jobId}`;
    mockJobs.set(req.jobId, {
      jobId: req.jobId,
      recipeName: req.recipeName || "Paati's Sambar",
      servings: req.servings || 4,
      startedAt: Date.now(),
      recipeId,
      transcript: SAMPLE_TRANSCRIPT.map((line) => ({ ...line })),
    });
    return { jobId: req.jobId };
  },

  async getJobStatus(jobId: string): Promise<JobStatusResponse> {
    await delay(250);
    let job = mockJobs.get(jobId);

    // Support reloading /processing/:jobId directly in demo mode
    if (!job) {
      job = {
        jobId,
        recipeName: "Paati's Sambar",
        servings: 4,
        startedAt: Date.now() - 2000,
        recipeId: `recipe-${jobId}`,
        transcript: SAMPLE_TRANSCRIPT.map((line) => ({ ...line })),
      };
      mockJobs.set(jobId, job);
    }

    const elapsed = Date.now() - job.startedAt;

    if (elapsed < 1800) {
      return { stage: 'uploading' };
    }

    if (elapsed < 3800) {
      return { stage: 'transcribing' };
    }

    if (elapsed < 5800) {
      return {
        stage: 'understanding',
        transcript: job.transcript,
      };
    }

    if (!job.clarifiedAt) {
      return {
        stage: 'needs_clarification',
        transcript: job.transcript,
        clarification: {
          id: 'clarify-hand-size',
          question: "Paati said 'oru kai paruppu'. Is her hand small, medium or large?",
          options: ['Small', 'Medium', 'Large'],
        },
      };
    }

    const postClarifyElapsed = Date.now() - job.clarifiedAt;
    if (postClarifyElapsed < 2000) {
      return {
        stage: 'converting',
        transcript: job.transcript,
      };
    }

    if (!mockRecipes.has(job.recipeId)) {
      mockRecipes.set(
        job.recipeId,
        buildSambarRecipe(job.recipeId, job.recipeName, job.servings, job.handAnswer)
      );
    }

    return {
      stage: 'done',
      transcript: job.transcript,
      recipeId: job.recipeId,
    };
  },

  async updateMockTranscript(jobId: string, transcript: TranscriptLine[]): Promise<void> {
    const job = mockJobs.get(jobId);
    if (job) {
      job.transcript = transcript.map((line) => ({ ...line }));
    }
  },

  async submitClarification(req: ClarifyRequest): Promise<ClarifyResponse> {
    await delay(300);
    const job = mockJobs.get(req.jobId);
    if (job) {
      job.handAnswer = req.answer;
      job.clarifiedAt = Date.now();
      mockRecipes.set(
        job.recipeId,
        buildSambarRecipe(job.recipeId, job.recipeName, job.servings, job.handAnswer)
      );
    }
    return { ok: true };
  },

  async getRecipe(id: string): Promise<Recipe> {
    await delay(300);
    const fromSaved = savedBookRecipes.find((r) => r.id === id);
    if (fromSaved) {
      return fromSaved;
    }
    const fromMock = mockRecipes.get(id);
    if (fromMock) {
      return fromMock;
    }
    // Fallback for direct URL preview in mock mode
    const fallback = buildSambarRecipe(id, "Paati's Sambar", 4);
    mockRecipes.set(id, fallback);
    return fallback;
  },

  async getRecipes(): Promise<Recipe[]> {
    await delay(250);
    return [...savedBookRecipes];
  },

  async saveRecipe(recipe: Recipe): Promise<SaveRecipeResponse> {
    await delay(250);
    const existingIdx = savedBookRecipes.findIndex((r) => r.id === recipe.id);
    if (existingIdx >= 0) {
      savedBookRecipes[existingIdx] = recipe;
    } else {
      savedBookRecipes = [recipe, ...savedBookRecipes];
    }
    mockRecipes.set(recipe.id, recipe);
    persistSavedRecipes(savedBookRecipes);
    return { id: recipe.id };
  },
};
