import { Link } from "wouter";
import { CheckCircle2, Circle, ChevronRight, ArrowRight, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { COURSES, Level } from "@/lib/data";
import { useProgress } from "@/hooks/useProgress";
import { cn } from "@/lib/utils";

const LEVEL_COLORS: Record<Level, string> = {
  Beginner: "text-green-600 dark:text-green-400 bg-green-500/10 border-green-500/20",
  Intermediate: "text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/20",
  Advanced: "text-orange-600 dark:text-orange-400 bg-orange-500/10 border-orange-500/20",
  Expert: "text-purple-600 dark:text-purple-400 bg-purple-500/10 border-purple-500/20"
};

const LEVEL_LINE: Record<Level, string> = {
  Beginner: "bg-green-500",
  Intermediate: "bg-blue-500",
  Advanced: "bg-orange-500",
  Expert: "bg-purple-500"
};

const PHASES = [
  { label: "Phase 1: Python Foundation", levels: ["Beginner"] as Level[], description: "Master Python and core CS concepts", courseIds: ["python-basics", "python-intermediate", "oop", "dsa", "git-github", "sql"] },
  { label: "Phase 2: Data Science", levels: ["Intermediate"] as Level[], description: "Learn the data science toolkit", courseIds: ["numpy", "pandas", "matplotlib"] },
  { label: "Phase 3: Machine Learning", levels: ["Intermediate", "Advanced"] as Level[], description: "Classical ML and deep learning", courseIds: ["ml-fundamentals", "scikit-learn", "deep-learning", "pytorch", "nlp"] },
  { label: "Phase 4: Generative AI & Production", levels: ["Expert"] as Level[], description: "LLMs, RAG, Agents, and deployment", courseIds: ["llms", "rag-systems", "ai-agents"] }
];

const sortedCourses = [...COURSES].sort((a, b) => a.order - b.order);

export default function Roadmap() {
  const { isCourseComplete, overallProgress, progress } = useProgress();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-muted/20 py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-foreground mb-3">Learning Roadmap</h1>
          <p className="text-muted-foreground text-lg mb-6">
            27 topics — structured from your first Python variable to deploying production AI systems.
          </p>
          <div className="inline-flex items-center gap-4 bg-card border border-border rounded-xl px-6 py-3">
            <div>
              <div className="text-2xl font-bold text-foreground">{progress.completedCourses.length}</div>
              <div className="text-xs text-muted-foreground">Completed</div>
            </div>
            <div className="w-px h-8 bg-border" />
            <div className="w-48">
              <div className="flex justify-between text-xs text-muted-foreground mb-1">
                <span>Overall Progress</span>
                <span>{overallProgress}%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-700"
                  style={{ width: `${overallProgress}%` }}
                />
              </div>
            </div>
            <div className="w-px h-8 bg-border" />
            <div>
              <div className="text-2xl font-bold text-foreground">{COURSES.length - progress.completedCourses.length}</div>
              <div className="text-xs text-muted-foreground">Remaining</div>
            </div>
          </div>
        </div>
      </div>

      {/* Level Legend */}
      <div className="max-w-4xl mx-auto px-4 py-6 flex flex-wrap gap-3">
        {(Object.entries(LEVEL_COLORS) as [Level, string][]).map(([level, cls]) => (
          <Badge key={level} className={cn("text-xs border", cls)}>{level}</Badge>
        ))}
      </div>

      {/* Roadmap */}
      <div className="max-w-4xl mx-auto px-4 pb-20">
        {PHASES.map((phase, phaseIdx) => {
          const phaseCourses = sortedCourses.filter(c => phase.courseIds.includes(c.id));
          const phaseCompleted = phaseCourses.filter(c => isCourseComplete(c.id)).length;
          return (
            <div key={phase.label} className="mb-12">
              {/* Phase Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                  {phaseIdx + 1}
                </div>
                <div className="flex-1">
                  <h2 className="text-lg font-semibold text-foreground">{phase.label}</h2>
                  <p className="text-sm text-muted-foreground">{phase.description} · {phaseCompleted}/{phaseCourses.length} completed</p>
                </div>
                <div className="text-xs text-muted-foreground">
                  {Math.round((phaseCompleted / phaseCourses.length) * 100)}%
                </div>
              </div>

              {/* Courses in Phase */}
              <div className="relative pl-6">
                <div className="absolute left-[11px] top-0 bottom-0 w-0.5 bg-border" />
                <div className="space-y-3">
                  {phaseCourses.map((course, idx) => {
                    const completed = isCourseComplete(course.id);
                    const isFirst = idx === 0;
                    const prevCourseId = idx > 0 ? phaseCourses[idx - 1]?.id : null;
                    const prevCompleted = !prevCourseId || isCourseComplete(prevCourseId);
                    const available = completed || isFirst || prevCompleted;
                    return (
                      <div key={course.id} className="relative">
                        {/* Node dot */}
                        <div className={cn(
                          "absolute -left-[17px] top-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-2 flex items-center justify-center z-10 bg-background",
                          completed ? "border-primary" : available ? "border-muted-foreground/40" : "border-muted-foreground/20"
                        )}>
                          {completed ? (
                            <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                          ) : (
                            <div className={cn("w-1.5 h-1.5 rounded-full", available ? "bg-muted-foreground/40" : "bg-muted-foreground/20")} />
                          )}
                        </div>

                        <Link
                          href={`/course/${course.id}`}
                          className={cn(
                            "block bg-card border rounded-xl p-4 ml-3 transition-all duration-200 group",
                            completed
                              ? "border-primary/30 bg-primary/5"
                              : available
                              ? "border-border hover:border-primary/40 hover:shadow-md"
                              : "border-border opacity-60 cursor-default"
                          )}
                          data-testid={`roadmap-course-${course.id}`}
                          onClick={e => !available && e.preventDefault()}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 min-w-0">
                              <div className={cn("w-1 h-8 rounded-full flex-shrink-0", LEVEL_LINE[course.level])} />
                              <div className="min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <h3 className={cn(
                                    "font-semibold text-sm",
                                    completed ? "text-primary" : "text-foreground group-hover:text-primary transition-colors"
                                  )}>
                                    {course.order}. {course.title}
                                  </h3>
                                  <Badge className={cn("text-xs border flex-shrink-0", LEVEL_COLORS[course.level])}>
                                    {course.level}
                                  </Badge>
                                </div>
                                <p className="text-xs text-muted-foreground mt-0.5 truncate">{course.description}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 flex-shrink-0 ml-3">
                              <span className="text-xs text-muted-foreground hidden sm:block">{course.duration}</span>
                              {completed ? (
                                <CheckCircle2 className="w-5 h-5 text-primary" />
                              ) : !available ? (
                                <Lock className="w-4 h-4 text-muted-foreground/40" />
                              ) : (
                                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                              )}
                            </div>
                          </div>
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Phase connector arrow */}
              {phaseIdx < PHASES.length - 1 && (
                <div className="flex justify-center my-6">
                  <div className="flex flex-col items-center gap-1 text-muted-foreground/40">
                    <div className="w-0.5 h-4 bg-current" />
                    <ArrowRight className="w-4 h-4 rotate-90" />
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {/* Completion Banner */}
        {overallProgress === 100 && (
          <div className="bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 rounded-2xl p-8 text-center">
            <div className="text-4xl mb-3">🎓</div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Roadmap Complete!</h2>
            <p className="text-muted-foreground mb-4">You have completed all 27 topics. You are now an AI Engineer.</p>
            <Button asChild>
              <Link href="/dashboard">View Your Achievements</Link>
            </Button>
          </div>
        )}

        {overallProgress < 100 && overallProgress > 0 && (
          <div className="text-center mt-8">
            <p className="text-sm text-muted-foreground mb-4">
              Keep going — {Math.round(COURSES.length * (1 - overallProgress / 100))} topics left to complete the roadmap.
            </p>
            <Button asChild variant="outline">
              <Link href="/courses">Continue Learning</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
