import { useState, useEffect, useCallback } from "react";
import { Link } from "wouter";
import { ArrowRight, Trophy, Clock, CheckCircle2, XCircle, Medal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { COURSES, Level } from "@/lib/data";
import { useProgress } from "@/hooks/useProgress";
import { cn } from "@/lib/utils";

const LEVEL_COLORS: Record<Level, string> = {
  Beginner: "text-green-600 dark:text-green-400 bg-green-500/10 border-green-500/20",
  Intermediate: "text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/20",
  Advanced: "text-orange-600 dark:text-orange-400 bg-orange-500/10 border-orange-500/20",
  Expert: "text-purple-600 dark:text-purple-400 bg-purple-500/10 border-purple-500/20"
};

const QUESTION_TIME = 30;

interface QuizState {
  courseId: string;
  currentQ: number;
  answers: number[];
  timeLeft: number;
  finished: boolean;
}

export default function QuizPage() {
  const { progress, recordQuizScore } = useProgress();
  const [activeQuiz, setActiveQuiz] = useState<QuizState | null>(null);

  const coursesWithQuizzes = COURSES.filter(c => c.quiz.length > 0).sort((a, b) => a.order - b.order);

  const startQuiz = (courseId: string) => {
    setActiveQuiz({
      courseId,
      currentQ: 0,
      answers: [],
      timeLeft: QUESTION_TIME,
      finished: false
    });
  };

  const handleAnswer = useCallback((answerIdx: number) => {
    if (!activeQuiz || activeQuiz.finished) return;
    const newAnswers = [...activeQuiz.answers, answerIdx];
    const course = COURSES.find(c => c.id === activeQuiz.courseId);
    if (!course) return;
    if (activeQuiz.currentQ + 1 >= course.quiz.length) {
      const finalState = { ...activeQuiz, answers: newAnswers, finished: true };
      const score = newAnswers.filter((a, i) => a === course.quiz[i].correctIndex).length;
      recordQuizScore(activeQuiz.courseId, score, course.quiz.length);
      setActiveQuiz(finalState);
    } else {
      setActiveQuiz({ ...activeQuiz, currentQ: activeQuiz.currentQ + 1, answers: newAnswers, timeLeft: QUESTION_TIME });
    }
  }, [activeQuiz, recordQuizScore]);

  useEffect(() => {
    if (!activeQuiz || activeQuiz.finished) return;
    const interval = setInterval(() => {
      setActiveQuiz(prev => {
        if (!prev || prev.finished) return prev;
        if (prev.timeLeft <= 1) {
          // Time's up — auto-submit with -1 (wrong)
          const newAnswers = [...prev.answers, -1];
          const course = COURSES.find(c => c.id === prev.courseId);
          if (!course) return prev;
          if (prev.currentQ + 1 >= course.quiz.length) {
            const score = newAnswers.filter((a, i) => a === course.quiz[i].correctIndex).length;
            recordQuizScore(prev.courseId, score, course.quiz.length);
            return { ...prev, answers: newAnswers, finished: true };
          }
          return { ...prev, currentQ: prev.currentQ + 1, answers: newAnswers, timeLeft: QUESTION_TIME };
        }
        return { ...prev, timeLeft: prev.timeLeft - 1 };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [activeQuiz?.finished, activeQuiz?.courseId, recordQuizScore]);

  // Leaderboard from quiz scores
  const leaderboard = [...progress.quizScores]
    .map(s => {
      const course = COURSES.find(c => c.id === s.courseId);
      return { ...s, title: course?.title || s.courseId, pct: Math.round((s.score / s.total) * 100) };
    })
    .sort((a, b) => b.pct - a.pct)
    .slice(0, 10);

  if (activeQuiz) {
    const course = COURSES.find(c => c.id === activeQuiz.courseId);
    if (!course) return null;

    if (activeQuiz.finished) {
      const score = activeQuiz.answers.filter((a, i) => a === course.quiz[i].correctIndex).length;
      const pct = Math.round((score / course.quiz.length) * 100);
      const passed = pct >= 70;
      return (
        <div className="min-h-screen bg-background flex items-center justify-center px-4">
          <div className="max-w-md w-full bg-card border border-border rounded-2xl p-8 text-center shadow-xl">
            <div className={cn("w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4", passed ? "bg-green-500/10" : "bg-red-500/10")}>
              {passed ? <Trophy className="w-8 h-8 text-green-500" /> : <XCircle className="w-8 h-8 text-red-500" />}
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-1">{passed ? "Well done!" : "Keep practicing!"}</h2>
            <p className="text-muted-foreground mb-6">{course.title}</p>
            <div className="text-5xl font-bold mb-2" style={{ color: passed ? "#22c55e" : "#ef4444" }}>
              {pct}%
            </div>
            <p className="text-muted-foreground mb-6">{score} out of {course.quiz.length} correct</p>
            <div className="space-y-2 mb-8 text-left">
              {course.quiz.map((q, i) => {
                const correct = activeQuiz.answers[i] === q.correctIndex;
                return (
                  <div key={q.id} className={cn("flex items-start gap-2 p-3 rounded-lg text-sm", correct ? "bg-green-500/10" : "bg-red-500/10")}>
                    {correct ? <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" /> : <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />}
                    <span className={cn("text-xs", correct ? "text-green-700 dark:text-green-300" : "text-red-700 dark:text-red-300")}>{q.question}</span>
                  </div>
                );
              })}
            </div>
            <div className="flex gap-3">
              <Button onClick={() => startQuiz(activeQuiz.courseId)} variant="outline" className="flex-1" data-testid="button-retry-quiz">
                Try Again
              </Button>
              <Button onClick={() => setActiveQuiz(null)} className="flex-1" data-testid="button-back-quiz">
                All Quizzes
              </Button>
            </div>
          </div>
        </div>
      );
    }

    const q = course.quiz[activeQuiz.currentQ];
    const progressPct = ((activeQuiz.currentQ) / course.quiz.length) * 100;
    const timePct = (activeQuiz.timeLeft / QUESTION_TIME) * 100;

    return (
      <div className="min-h-screen bg-background px-4 py-10">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-semibold text-foreground">{course.title}</h2>
              <p className="text-sm text-muted-foreground">Question {activeQuiz.currentQ + 1} of {course.quiz.length}</p>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setActiveQuiz(null)}>Exit</Button>
          </div>

          {/* Progress */}
          <Progress value={progressPct} className="h-1.5 mb-6" />

          {/* Timer */}
          <div className="flex items-center gap-3 mb-6">
            <Clock className={cn("w-4 h-4", activeQuiz.timeLeft <= 10 ? "text-red-500" : "text-muted-foreground")} />
            <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
              <div
                className={cn("h-full rounded-full transition-all", activeQuiz.timeLeft <= 10 ? "bg-red-500" : "bg-primary")}
                style={{ width: `${timePct}%` }}
              />
            </div>
            <span className={cn("text-sm font-mono font-medium w-6 text-right", activeQuiz.timeLeft <= 10 ? "text-red-500" : "text-muted-foreground")}>
              {activeQuiz.timeLeft}
            </span>
          </div>

          {/* Question */}
          <div className="bg-card border border-border rounded-2xl p-6 mb-5">
            <p className="text-lg font-medium text-foreground leading-relaxed">{q.question}</p>
          </div>

          {/* Options */}
          <div className="space-y-3">
            {q.options.map((opt, oi) => (
              <button
                key={oi}
                onClick={() => handleAnswer(oi)}
                className="w-full text-left flex items-center gap-4 px-5 py-4 bg-card border border-border rounded-xl hover:border-primary/60 hover:bg-primary/5 transition-all group"
                data-testid={`quiz-option-${oi}`}
              >
                <div className="w-8 h-8 rounded-full border-2 border-border group-hover:border-primary flex items-center justify-center text-sm font-bold text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0">
                  {String.fromCharCode(65 + oi)}
                </div>
                <span className="text-sm text-foreground">{opt}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-muted/20 py-10 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold text-foreground mb-2">Quiz System</h1>
          <p className="text-muted-foreground">
            Test your knowledge with timed MCQ quizzes. Pass score is 70% — scores are saved to your dashboard.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Quiz List */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-semibold text-foreground mb-4">Available Quizzes ({coursesWithQuizzes.length})</h2>
            {coursesWithQuizzes.map(course => {
              const prevScore = progress.quizScores.find(s => s.courseId === course.id);
              const pct = prevScore ? Math.round((prevScore.score / prevScore.total) * 100) : null;
              return (
                <div
                  key={course.id}
                  className="bg-card border border-border rounded-xl p-5 flex items-center justify-between gap-4 hover:border-primary/40 transition-all"
                  data-testid={`quiz-card-${course.id}`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium text-foreground truncate">{course.title}</h3>
                      <Badge className={cn("text-xs border flex-shrink-0", LEVEL_COLORS[course.level])}>{course.level}</Badge>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span>{course.quiz.length} questions</span>
                      <span>·</span>
                      <span>{QUESTION_TIME}s per question</span>
                      {pct !== null && (
                        <>
                          <span>·</span>
                          <span className={cn("font-medium", pct >= 70 ? "text-green-500" : "text-red-500")}>
                            Best: {pct}%
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => startQuiz(course.id)}
                    variant={pct !== null && pct >= 70 ? "outline" : "default"}
                    className="flex-shrink-0"
                    data-testid={`button-start-quiz-${course.id}`}
                  >
                    {pct !== null ? "Retake" : "Start"}
                    <ArrowRight className="w-3 h-3 ml-1.5" />
                  </Button>
                </div>
              );
            })}
          </div>

          {/* Leaderboard */}
          <div className="space-y-4">
            <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-yellow-500" />
              Your Best Scores
            </h2>
            {leaderboard.length === 0 ? (
              <div className="bg-card border border-border rounded-xl p-6 text-center">
                <Trophy className="w-8 h-8 text-muted-foreground/30 mx-auto mb-3" />
                <p className="text-sm text-muted-foreground">Complete quizzes to see your scores here.</p>
              </div>
            ) : (
              <div className="bg-card border border-border rounded-xl overflow-hidden">
                {leaderboard.map((entry, i) => (
                  <div
                    key={entry.courseId}
                    className="flex items-center gap-3 p-3 border-b border-border last:border-0"
                    data-testid={`leaderboard-entry-${i}`}
                  >
                    <div className={cn(
                      "w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0",
                      i === 0 ? "bg-yellow-500 text-white" :
                      i === 1 ? "bg-gray-300 dark:bg-gray-600 text-foreground" :
                      i === 2 ? "bg-orange-400 text-white" :
                      "bg-muted text-muted-foreground"
                    )}>
                      {i < 3 ? <Medal className="w-3 h-3" /> : i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium text-foreground truncate">{entry.title}</div>
                      <div className="h-1 bg-muted rounded-full mt-1 overflow-hidden">
                        <div
                          className={cn("h-full rounded-full", entry.pct >= 70 ? "bg-green-500" : "bg-red-400")}
                          style={{ width: `${entry.pct}%` }}
                        />
                      </div>
                    </div>
                    <span className={cn("text-sm font-bold flex-shrink-0", entry.pct >= 70 ? "text-green-500" : "text-red-500")}>
                      {entry.pct}%
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
