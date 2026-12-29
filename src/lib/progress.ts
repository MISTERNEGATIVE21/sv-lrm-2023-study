export interface StudyProgress {
  completedSlugs: string[];
  bookmarkedSlugs: string[];
  lastReadSlug: string;
  flashcardRatings: Record<string, "again" | "good" | "easy">;
  quizScore: { correct: number; total: number } | null;
  darkMode: boolean;
}

const KEY = "sv-lrm-2023-progress-v1";

const DEFAULT_PROGRESS: StudyProgress = {
  completedSlugs: [],
  bookmarkedSlugs: ["whats-new-2023", "scheduling-regions"],
  lastReadSlug: "whats-new-2023",
  flashcardRatings: {},
  quizScore: null,
  darkMode: false,
};

export function loadProgress(): StudyProgress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      completedSlugs: Array.isArray(parsed.completedSlugs) ? parsed.completedSlugs : [],
      bookmarkedSlugs: Array.isArray(parsed.bookmarkedSlugs) ? parsed.bookmarkedSlugs : [],
      flashcardRatings: parsed.flashcardRatings ?? {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(p: StudyProgress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    // ignore storage quota errors
  }
}
