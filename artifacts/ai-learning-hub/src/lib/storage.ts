export interface UserProgress {
  userId: string;
  name: string;
  completedCourses: string[];
  quizScores: { courseId: string; score: number; total: number; date: string }[];
  bookmarks: string[];
  streak: number;
  lastVisit: string;
  totalXP: number;
  badges: string[];
}

const PROGRESS_KEY = "ailh_progress";

const DEFAULT_PROGRESS: UserProgress = {
  userId: "local-user",
  name: "Learner",
  completedCourses: [],
  quizScores: [],
  bookmarks: [],
  streak: 0,
  lastVisit: new Date().toISOString(),
  totalXP: 0,
  badges: []
};

export function getProgress(): UserProgress {
  try {
    const stored = localStorage.getItem(PROGRESS_KEY);
    if (!stored) return { ...DEFAULT_PROGRESS };
    return { ...DEFAULT_PROGRESS, ...JSON.parse(stored) };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage errors
  }
}

export function markCourseComplete(courseId: string): UserProgress {
  const progress = getProgress();
  if (!progress.completedCourses.includes(courseId)) {
    progress.completedCourses.push(courseId);
    progress.totalXP += 100;
    progress.badges = computeBadges(progress.completedCourses.length);
  }
  saveProgress(progress);
  return progress;
}

export function unmarkCourseComplete(courseId: string): UserProgress {
  const progress = getProgress();
  progress.completedCourses = progress.completedCourses.filter(id => id !== courseId);
  progress.totalXP = Math.max(0, progress.totalXP - 100);
  progress.badges = computeBadges(progress.completedCourses.length);
  saveProgress(progress);
  return progress;
}

export function saveQuizScore(courseId: string, score: number, total: number): UserProgress {
  const progress = getProgress();
  const existingIndex = progress.quizScores.findIndex(s => s.courseId === courseId);
  const entry = { courseId, score, total, date: new Date().toISOString() };
  if (existingIndex >= 0) {
    if (score > progress.quizScores[existingIndex].score) {
      progress.quizScores[existingIndex] = entry;
      progress.totalXP += 25;
    }
  } else {
    progress.quizScores.push(entry);
    if (score >= total * 0.7) {
      progress.totalXP += 50;
    }
  }
  saveProgress(progress);
  return progress;
}

export function toggleBookmark(courseId: string): UserProgress {
  const progress = getProgress();
  if (progress.bookmarks.includes(courseId)) {
    progress.bookmarks = progress.bookmarks.filter(id => id !== courseId);
  } else {
    progress.bookmarks.push(courseId);
  }
  saveProgress(progress);
  return progress;
}

export function updateName(name: string): UserProgress {
  const progress = getProgress();
  progress.name = name;
  saveProgress(progress);
  return progress;
}

export function updateStreak(): UserProgress {
  const progress = getProgress();
  const today = new Date().toDateString();
  const lastVisit = new Date(progress.lastVisit).toDateString();
  const yesterday = new Date(Date.now() - 86400000).toDateString();

  if (lastVisit === today) {
    // same day, no change
  } else if (lastVisit === yesterday) {
    progress.streak += 1;
  } else {
    progress.streak = 1;
  }
  progress.lastVisit = new Date().toISOString();
  saveProgress(progress);
  return progress;
}

function computeBadges(completedCount: number): string[] {
  const badges: string[] = [];
  if (completedCount >= 1) badges.push("First Steps");
  if (completedCount >= 5) badges.push("Getting Serious");
  if (completedCount >= 13) badges.push("Halfway There");
  if (completedCount >= 27) badges.push("AI Ready");
  return badges;
}
