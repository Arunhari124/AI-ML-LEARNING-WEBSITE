import { useState } from "react";
import { Code2, ChevronDown, ChevronUp, Lightbulb } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PROJECTS, Level } from "@/lib/data";
import { cn } from "@/lib/utils";

const LEVELS: Level[] = ["Beginner", "Intermediate", "Advanced", "Expert"];

const LEVEL_COLORS: Record<Level, string> = {
  Beginner: "text-green-600 dark:text-green-400 bg-green-500/10 border-green-500/20",
  Intermediate: "text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/20",
  Advanced: "text-orange-600 dark:text-orange-400 bg-orange-500/10 border-orange-500/20",
  Expert: "text-purple-600 dark:text-purple-400 bg-purple-500/10 border-purple-500/20"
};

const LEVEL_BG: Record<Level, string> = {
  Beginner: "from-green-500/10 to-transparent",
  Intermediate: "from-blue-500/10 to-transparent",
  Advanced: "from-orange-500/10 to-transparent",
  Expert: "from-purple-500/10 to-transparent"
};

const LEVEL_DESC: Record<Level, string> = {
  Beginner: "Build confidence with fundamental programming concepts",
  Intermediate: "Apply data handling, APIs, and application architecture",
  Advanced: "Implement real ML models and data-driven applications",
  Expert: "Build production-grade AI systems and deploy them"
};

export default function Projects() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [activeLevel, setActiveLevel] = useState<Level | "All">("All");

  const filteredProjects = PROJECTS.filter(p => activeLevel === "All" || p.level === activeLevel);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-muted/20 py-10 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold text-foreground mb-2">Project Hub</h1>
          <p className="text-muted-foreground mb-6">
            {PROJECTS.length} real-world projects from beginner scripts to production AI systems.
            Build them to solidify your learning.
          </p>
          <div className="flex gap-2 flex-wrap">
            <Button
              variant={activeLevel === "All" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveLevel("All")}
              data-testid="filter-all-projects"
            >
              All ({PROJECTS.length})
            </Button>
            {LEVELS.map(level => (
              <Button
                key={level}
                variant={activeLevel === level ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveLevel(level)}
                data-testid={`filter-${level.toLowerCase()}-projects`}
              >
                {level} ({PROJECTS.filter(p => p.level === level).length})
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Projects by Level */}
      <div className="max-w-5xl mx-auto px-4 py-10 space-y-12">
        {(activeLevel === "All" ? LEVELS : [activeLevel]).map(level => {
          const levelProjects = filteredProjects.filter(p => p.level === level);
          if (levelProjects.length === 0) return null;
          return (
            <div key={level}>
              {/* Level Header */}
              <div className={cn("rounded-xl p-5 mb-6 bg-gradient-to-r", LEVEL_BG[level])}>
                <div className="flex items-center gap-3">
                  <Badge className={cn("text-sm border", LEVEL_COLORS[level])}>{level}</Badge>
                  <div>
                    <h2 className="font-semibold text-foreground">{level} Projects</h2>
                    <p className="text-sm text-muted-foreground">{LEVEL_DESC[level]}</p>
                  </div>
                </div>
              </div>

              {/* Project Cards */}
              <div className="space-y-4">
                {levelProjects.map(project => {
                  const isExpanded = expanded === project.id;
                  return (
                    <div
                      key={project.id}
                      className="bg-card border border-border rounded-xl overflow-hidden hover:border-primary/30 transition-all"
                      data-testid={`project-${project.id}`}
                    >
                      <button
                        className="w-full text-left p-5 flex items-start justify-between gap-4"
                        onClick={() => setExpanded(isExpanded ? null : project.id)}
                        data-testid={`button-expand-${project.id}`}
                      >
                        <div className="flex items-start gap-4 min-w-0">
                          <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0", LEVEL_COLORS[project.level])}>
                            <Code2 className="w-5 h-5" />
                          </div>
                          <div className="min-w-0">
                            <h3 className="font-semibold text-foreground mb-1">{project.title}</h3>
                            <p className="text-sm text-muted-foreground">{project.description}</p>
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {project.techStack.map(tech => (
                                <span key={tech} className="text-xs bg-muted text-muted-foreground rounded px-2 py-0.5">{tech}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-1" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-1" />
                        )}
                      </button>

                      {isExpanded && (
                        <div className="px-5 pb-5 border-t border-border">
                          <div className="mt-4 grid sm:grid-cols-2 gap-5">
                            <div>
                              <h4 className="text-sm font-semibold text-foreground mb-3">Features to Build</h4>
                              <ul className="space-y-2">
                                {project.features.map((f, i) => (
                                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                                    <span className="text-primary mt-0.5 flex-shrink-0">—</span>
                                    {f}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                                <Lightbulb className="w-4 h-4 text-yellow-500" />
                                Starter Tips
                              </h4>
                              <p className="text-sm text-muted-foreground leading-relaxed">{project.tips}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
