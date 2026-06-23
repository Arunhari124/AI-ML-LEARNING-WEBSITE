import { useState } from "react";
import { Link } from "wouter";
import { Search, BookOpen, Clock, Bookmark, BookmarkCheck, CheckCircle2, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { COURSES, Level } from "@/lib/data";
import { useProgress } from "@/hooks/useProgress";
import { cn } from "@/lib/utils";

const LEVELS: Level[] = ["Beginner", "Intermediate", "Advanced", "Expert"];

const LEVEL_COLORS: Record<Level, string> = {
  Beginner: "text-green-600 dark:text-green-400 bg-green-500/10 border-green-500/20",
  Intermediate: "text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/20",
  Advanced: "text-orange-600 dark:text-orange-400 bg-orange-500/10 border-orange-500/20",
  Expert: "text-purple-600 dark:text-purple-400 bg-purple-500/10 border-purple-500/20"
};

const LEVEL_BAR: Record<Level, string> = {
  Beginner: "bg-green-500",
  Intermediate: "bg-blue-500",
  Advanced: "bg-orange-500",
  Expert: "bg-purple-500"
};

export default function Courses() {
  const [search, setSearch] = useState("");
  const [activeLevel, setActiveLevel] = useState<Level | "All">("All");
  const { isCourseComplete, isBookmarked, bookmark, overallProgress, progress } = useProgress();

  const sorted = [...COURSES].sort((a, b) => a.order - b.order);

  const filtered = sorted.filter(course => {
    const matchesSearch =
      course.title.toLowerCase().includes(search.toLowerCase()) ||
      course.description.toLowerCase().includes(search.toLowerCase()) ||
      course.topics.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchesLevel = activeLevel === "All" || course.level === activeLevel;
    return matchesSearch && matchesLevel;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-muted/20 py-10 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold text-foreground mb-2">All Courses</h1>
          <p className="text-muted-foreground mb-6">
            {progress.completedCourses.length} of {COURSES.length} completed · {overallProgress}% through the roadmap
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search courses, topics..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pl-9"
                data-testid="input-course-search"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <Button
                variant={activeLevel === "All" ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveLevel("All")}
                data-testid="filter-all"
              >
                All ({COURSES.length})
              </Button>
              {LEVELS.map(level => (
                <Button
                  key={level}
                  variant={activeLevel === level ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveLevel(level)}
                  data-testid={`filter-${level.toLowerCase()}`}
                >
                  {level} ({COURSES.filter(c => c.level === level).length})
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Course Grid */}
      <div className="max-w-5xl mx-auto px-4 py-10">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <BookOpen className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-muted-foreground">No courses match your search.</p>
            <Button variant="ghost" className="mt-3" onClick={() => { setSearch(""); setActiveLevel("All"); }}>
              Clear filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map(course => {
              const completed = isCourseComplete(course.id);
              const bookmarked = isBookmarked(course.id);
              return (
                <div
                  key={course.id}
                  className={cn(
                    "relative bg-card border rounded-xl overflow-hidden group transition-all duration-200 hover:shadow-lg",
                    completed ? "border-primary/30" : "border-border hover:border-primary/40"
                  )}
                  data-testid={`course-card-${course.id}`}
                >
                  <div className={cn("h-1 w-full", LEVEL_BAR[course.level])} />
                  <div className="p-5">
                    {/* Top row */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Badge className={cn("text-xs border", LEVEL_COLORS[course.level])}>
                          {course.level}
                        </Badge>
                        <span className="text-xs text-muted-foreground">#{course.order}</span>
                      </div>
                      <button
                        onClick={e => { e.preventDefault(); bookmark(course.id); }}
                        className="text-muted-foreground hover:text-primary transition-colors p-1 -m-1 rounded"
                        data-testid={`button-bookmark-${course.id}`}
                        aria-label={bookmarked ? "Remove bookmark" : "Bookmark course"}
                      >
                        {bookmarked ? (
                          <BookmarkCheck className="w-4 h-4 text-primary" />
                        ) : (
                          <Bookmark className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    {/* Title */}
                    <h3 className="font-semibold text-foreground mb-1.5 group-hover:text-primary transition-colors line-clamp-2">
                      {course.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{course.description}</p>

                    {/* Topics */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {course.topics.slice(0, 3).map(topic => (
                        <span key={topic} className="text-xs bg-muted text-muted-foreground rounded px-2 py-0.5">{topic}</span>
                      ))}
                      {course.topics.length > 3 && (
                        <span className="text-xs text-muted-foreground">+{course.topics.length - 3}</span>
                      )}
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" />{course.lessons} lessons</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{course.duration}</span>
                      </div>
                      {completed && (
                        <div className="flex items-center gap-1 text-primary">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span className="text-xs font-medium">Done</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* CTA overlay */}
                  <Link
                    href={`/course/${course.id}`}
                    className="absolute inset-0 z-10"
                    aria-label={`Open ${course.title}`}
                  />
                  <div className="px-5 pb-4">
                    <div className="flex items-center justify-between pt-3 border-t border-border">
                      <span className="text-xs text-primary font-medium flex items-center gap-1">
                        {completed ? "Review" : "Start Course"} <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
