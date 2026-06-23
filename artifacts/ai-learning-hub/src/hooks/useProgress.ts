import { useState, useEffect } from "react";
import {
  UserProgress,
  getProgress,
  markCourseComplete,
  unmarkCourseComplete,
  saveQuizScore,
  toggleBookmark,
  updateName,
  updateStreak
} from "@/lib/storage";
import { COURSES } from "@/lib/data";

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(getProgress);

  useEffect(() => {
    const updated = updateStreak();
    setProgress(updated);
  }, []);

  const completeCourse = (courseId: string) => {
    setProgress(markCourseComplete(courseId));
  };

  const uncompleteCourse = (courseId: string) => {
    setProgress(unmarkCourseComplete(courseId));
  };

  const recordQuizScore = (courseId: string, score: number, total: number) => {
    setProgress(saveQuizScore(courseId, score, total));
  };

  const bookmark = (courseId: string) => {
    setProgress(toggleBookmark(courseId));
  };

  const setName = (name: string) => {
    setProgress(updateName(name));
  };

  const isCourseComplete = (courseId: string) =>
    progress.completedCourses.includes(courseId);

  const isBookmarked = (courseId: string) =>
    progress.bookmarks.includes(courseId);

  const overallProgress = Math.round(
    (progress.completedCourses.length / COURSES.length) * 100
  );

  const level =
    progress.totalXP >= 2700
      ? "Expert"
      : progress.totalXP >= 1300
      ? "Advanced"
      : progress.totalXP >= 500
      ? "Intermediate"
      : "Beginner";

  return {
    progress,
    completeCourse,
    uncompleteCourse,
    recordQuizScore,
    bookmark,
    setName,
    isCourseComplete,
    isBookmarked,
    overallProgress,
    level
  };
}
