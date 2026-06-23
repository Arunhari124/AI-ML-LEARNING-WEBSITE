import { useState } from "react";
import { Link } from "wouter";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar, Cell } from "recharts";
import { Award, BookOpen, Flame, Star, TrendingUp, Bookmark, CheckCircle2, Edit2, Save, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { COURSES, Level } from "@/lib/data";
import { useProgress } from "@/hooks/useProgress";
import { cn } from "@/lib/utils";

const LEVEL_COLORS: Record<Level, string> = {
  Beginner: "#22c55e",
  Intermediate: "#3b82f6",
  Advanced: "#f97316",
  Expert: "#a855f7"
};

const BADGE_INFO: Record<string, { icon: string; desc: string; color: string }> = {
  "First Steps":    { icon: "🌱", desc: "Complete your first course", color: "text-green-500 bg-green-500/10 border-green-500/20" },
  "Getting Serious":{ icon: "⚡", desc: "Complete 5 courses", color: "text-blue-500 bg-blue-500/10 border-blue-500/20" },
  "Halfway There":  { icon: "🔥", desc: "Complete 13 courses", color: "text-orange-500 bg-orange-500/10 border-orange-500/20" },
  "AI Ready":       { icon: "🤖", desc: "Complete all 27 courses", color: "text-purple-500 bg-purple-500/10 border-purple-500/20" }
};

const ALL_BADGES = Object.keys(BADGE_INFO);

export default function Dashboard() {
  const { progress, overallProgress, level, setName, isBookmarked } = useProgress();
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(progress.name);

  const completedCourses = COURSES.filter(c => progress.completedCourses.includes(c.id));
  const bookmarkedCourses = COURSES.filter(c => isBookmarked(c.id));
  const sortedCourses = [...COURSES].sort((a, b) => a.order - b.order);

  const quizChartData = progress.quizScores.slice(-8).map(s => {
    const course = COURSES.find(c => c.id === s.courseId);
    return {
      name: course?.title.split(" ").slice(0, 2).join(" ") || s.courseId,
      score: Math.round((s.score / s.total) * 100),
      full: 100
    };
  });

  const byLevel: Record<Level, { completed: number; total: number }> = {
    Beginner: { completed: 0, total: 0 },
    Intermediate: { completed: 0, total: 0 },
    Advanced: { completed: 0, total: 0 },
    Expert: { completed: 0, total: 0 }
  };
  COURSES.forEach(c => {
    byLevel[c.level].total++;
    if (progress.completedCourses.includes(c.id)) byLevel[c.level].completed++;
  });

  const handleSaveName = () => {
    if (nameInput.trim()) {
      setName(nameInput.trim());
    }
    setEditingName(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Profile Header */}
      <div className="border-b border-border bg-muted/20 py-10 px-4">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-6">
          {/* Avatar */}
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
            {progress.name.charAt(0).toUpperCase()}
          </div>
          {/* Name & Level */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              {editingName ? (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={nameInput}
                    onChange={e => setNameInput(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') handleSaveName(); if (e.key === 'Escape') setEditingName(false); }}
                    className="text-2xl font-bold bg-transparent border-b-2 border-primary outline-none text-foreground"
                    autoFocus
                    data-testid="input-edit-name"
                  />
                  <button onClick={handleSaveName} className="text-primary" data-testid="button-save-name"><Save className="w-4 h-4" /></button>
                  <button onClick={() => setEditingName(false)} className="text-muted-foreground"><X className="w-4 h-4" /></button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold text-foreground">{progress.name}</h1>
                  <button
                    onClick={() => { setNameInput(progress.name); setEditingName(true); }}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    data-testid="button-edit-name"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <Badge variant="secondary" className={cn(
                "text-xs border",
                level === "Beginner" ? "text-green-600 dark:text-green-400 bg-green-500/10 border-green-500/20" :
                level === "Intermediate" ? "text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/20" :
                level === "Advanced" ? "text-orange-600 dark:text-orange-400 bg-orange-500/10 border-orange-500/20" :
                "text-purple-600 dark:text-purple-400 bg-purple-500/10 border-purple-500/20"
              )}>
                {level} Level
              </Badge>
              <span className="text-sm text-muted-foreground">{progress.totalXP} XP</span>
              {progress.streak > 0 && (
                <span className="flex items-center gap-1 text-sm text-orange-500">
                  <Flame className="w-4 h-4" />
                  {progress.streak} day streak
                </span>
              )}
            </div>
          </div>
          {/* Quick stats */}
          <div className="flex gap-6 text-center">
            <div>
              <div className="text-2xl font-bold text-foreground">{progress.completedCourses.length}</div>
              <div className="text-xs text-muted-foreground">Completed</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-foreground">{progress.quizScores.length}</div>
              <div className="text-xs text-muted-foreground">Quizzes</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-foreground">{progress.badges.length}</div>
              <div className="text-xs text-muted-foreground">Badges</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        {/* Overall Progress */}
        <div className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-foreground">Overall Progress</h2>
            <span className="text-2xl font-bold text-primary">{overallProgress}%</span>
          </div>
          <Progress value={overallProgress} className="h-3 mb-4" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
            {(Object.entries(byLevel) as [Level, { completed: number; total: number }][]).map(([lev, data]) => (
              <div key={lev} className="text-center">
                <div className="text-lg font-bold" style={{ color: LEVEL_COLORS[lev] }}>{data.completed}/{data.total}</div>
                <div className="text-xs text-muted-foreground">{lev}</div>
                <div className="h-1.5 bg-muted rounded-full mt-1 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${data.total > 0 ? (data.completed / data.total) * 100 : 0}%`, backgroundColor: LEVEL_COLORS[lev] }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { icon: CheckCircle2, label: "Courses Done", value: progress.completedCourses.length, color: "text-green-500 bg-green-500/10" },
            { icon: Flame, label: "Day Streak", value: progress.streak, color: "text-orange-500 bg-orange-500/10" },
            { icon: Star, label: "Total XP", value: progress.totalXP, color: "text-yellow-500 bg-yellow-500/10" },
            { icon: Bookmark, label: "Bookmarked", value: bookmarkedCourses.length, color: "text-blue-500 bg-blue-500/10" }
          ].map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="bg-card border border-border rounded-xl p-5 text-center" data-testid={`stat-card-${label.toLowerCase().replace(/\s+/g, '-')}`}>
              <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-3", color)}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="text-2xl font-bold text-foreground">{value}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{label}</div>
            </div>
          ))}
        </div>

        {/* Quiz Analytics */}
        {quizChartData.length > 0 && (
          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="font-semibold text-foreground mb-6">Quiz Performance</h2>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={quizChartData} margin={{ top: 5, right: 10, left: -20, bottom: 40 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
                  angle={-35}
                  textAnchor="end"
                  interval={0}
                />
                <YAxis tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: "12px" }}
                  formatter={(v: number) => [`${v}%`, "Score"]}
                />
                <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                  {quizChartData.map((entry, i) => (
                    <Cell key={i} fill={entry.score >= 70 ? "#22c55e" : entry.score >= 50 ? "#f97316" : "#ef4444"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Badges */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h2 className="font-semibold text-foreground mb-5">Achievement Badges</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {ALL_BADGES.map(badge => {
              const earned = progress.badges.includes(badge);
              const info = BADGE_INFO[badge];
              return (
                <div
                  key={badge}
                  className={cn(
                    "border rounded-xl p-4 text-center transition-all",
                    earned ? cn("border", info.color) : "border-border opacity-40"
                  )}
                  data-testid={`badge-${badge.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className="text-3xl mb-2">{info.icon}</div>
                  <div className="font-medium text-sm text-foreground mb-1">{badge}</div>
                  <div className="text-xs text-muted-foreground">{info.desc}</div>
                  {earned && (
                    <Badge className="mt-2 text-xs bg-primary/10 text-primary border-primary/20">Earned</Badge>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Completed Courses */}
        {completedCourses.length > 0 && (
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-semibold text-foreground">Completed Courses</h2>
              <span className="text-sm text-muted-foreground">{completedCourses.length} total</span>
            </div>
            <div className="space-y-3">
              {completedCourses.map(course => (
                <Link
                  key={course.id}
                  href={`/course/${course.id}`}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors group"
                  data-testid={`completed-course-${course.id}`}
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-sm text-foreground group-hover:text-primary transition-colors">{course.title}</span>
                    <Badge variant="secondary" className="text-xs hidden sm:inline-flex">{course.level}</Badge>
                  </div>
                  <span className="text-xs text-muted-foreground">{course.duration}</span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Bookmarked */}
        {bookmarkedCourses.length > 0 && (
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-semibold text-foreground">Bookmarked Courses</h2>
              <span className="text-sm text-muted-foreground">{bookmarkedCourses.length} saved</span>
            </div>
            <div className="space-y-3">
              {bookmarkedCourses.map(course => (
                <Link
                  key={course.id}
                  href={`/course/${course.id}`}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors group"
                  data-testid={`bookmarked-course-${course.id}`}
                >
                  <div className="flex items-center gap-3">
                    <Bookmark className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-sm text-foreground group-hover:text-primary transition-colors">{course.title}</span>
                  </div>
                  <Badge variant="secondary" className="text-xs">{course.level}</Badge>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {completedCourses.length === 0 && bookmarkedCourses.length === 0 && (
          <div className="text-center py-12 bg-card border border-border rounded-xl">
            <TrendingUp className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
            <h3 className="font-semibold text-foreground mb-2">Your journey starts here</h3>
            <p className="text-sm text-muted-foreground mb-6">Complete courses to track your progress and earn badges.</p>
            <Button asChild>
              <Link href="/roadmap">Start the Roadmap</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
