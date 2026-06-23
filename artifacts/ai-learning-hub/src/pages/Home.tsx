import { Link } from "wouter";
import { ArrowRight, BookOpen, Users, Code2, TrendingUp, Star, ChevronRight, Sparkles, Brain, Layers, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { COURSES, TESTIMONIALS, STATS } from "@/lib/data";
import { useProgress } from "@/hooks/useProgress";
import { cn } from "@/lib/utils";

const STAT_ICONS: Record<string, React.ElementType> = { Users, BookOpen, Code2, TrendingUp };

const ROADMAP_PREVIEW = [
  "Python Basics", "Python Intermediate", "OOP", "Data Structures", "Machine Learning",
  "Deep Learning", "NLP", "LLMs & Generative AI", "RAG Systems", "AI Agents"
];

const CATEGORIES = [
  { title: "Python & Programming", icon: Code2, color: "text-green-500", courses: 3, desc: "From basics to advanced Python patterns" },
  { title: "Data Science", icon: Layers, color: "text-blue-500", courses: 5, desc: "NumPy, Pandas, visualization & stats" },
  { title: "Machine Learning", icon: TrendingUp, color: "text-orange-500", courses: 4, desc: "Classical ML algorithms and best practices" },
  { title: "Deep Learning & AI", icon: Brain, color: "text-purple-500", courses: 8, desc: "Neural networks, PyTorch, TensorFlow, LLMs" },
  { title: "Generative AI", icon: Sparkles, color: "text-pink-500", courses: 4, desc: "RAG, AI Agents, prompt engineering" },
  { title: "MLOps & Deployment", icon: Cpu, color: "text-cyan-500", courses: 2, desc: "Ship models to production" }
];

export default function Home() {
  const { overallProgress } = useProgress();
  const featuredCourses = COURSES.slice(0, 6);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-background pt-20 pb-28 px-4">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto text-center">
          <Badge className="mb-6 px-4 py-1.5 text-xs font-semibold bg-primary/10 text-primary border-primary/20 hover:bg-primary/15">
            <Sparkles className="w-3 h-3 mr-1.5" />
            From Zero to Production AI
          </Badge>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6 leading-tight">
            Learn{" "}
            <span className="text-primary">Python</span>
            {" "}to Advanced{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              AI/ML
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            A structured, beginner-friendly roadmap from your first line of Python to building
            RAG systems, AI Agents, and production ML pipelines.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="h-12 px-8 text-base font-semibold" data-testid="button-start-learning">
              <Link href="/roadmap">
                Start Learning
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 px-8 text-base" data-testid="button-view-courses">
              <Link href="/courses">View Courses</Link>
            </Button>
          </div>
          {overallProgress > 0 && (
            <div className="mt-8 inline-flex items-center gap-3 bg-card border border-border rounded-full px-5 py-2.5">
              <div className="w-24 h-1.5 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${overallProgress}%` }} />
              </div>
              <span className="text-sm text-muted-foreground">
                {overallProgress}% complete — keep going!
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-muted/30 py-10 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map(({ label, value, icon }) => {
            const Icon = STAT_ICONS[icon] || BookOpen;
            return (
              <div key={label} className="text-center" data-testid={`stat-${label.toLowerCase().replace(/\s+/g, '-')}`}>
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-2xl font-bold text-foreground">{value}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{label}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Roadmap Preview */}
      <section className="py-20 px-4 bg-background">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-3">Your Learning Roadmap</h2>
            <p className="text-muted-foreground">27 structured topics from Python Basics to Production AI</p>
          </div>
          <div className="relative">
            <div className="flex flex-wrap justify-center gap-3">
              {ROADMAP_PREVIEW.map((topic, i) => (
                <div key={topic} className="flex items-center gap-3">
                  <div className={cn(
                    "px-4 py-2 rounded-lg border text-sm font-medium transition-colors",
                    i === 0
                      ? "bg-primary text-primary-foreground border-primary"
                      : i < 4
                      ? "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20"
                      : i < 7
                      ? "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20"
                      : "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20"
                  )}>
                    {topic}
                  </div>
                  {i < ROADMAP_PREVIEW.length - 1 && (
                    <ChevronRight className="w-4 h-4 text-muted-foreground/40 flex-shrink-0" />
                  )}
                </div>
              ))}
              <div className="flex items-center gap-3">
                <ChevronRight className="w-4 h-4 text-muted-foreground/40" />
                <span className="text-sm text-muted-foreground">+17 more topics</span>
              </div>
            </div>
          </div>
          <div className="text-center mt-10">
            <Button asChild variant="outline" data-testid="button-view-roadmap">
              <Link href="/roadmap">
                View Full Roadmap
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 px-4 bg-muted/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-3">Course Categories</h2>
            <p className="text-muted-foreground">Everything from day one Python to cutting-edge Generative AI</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CATEGORIES.map(({ title, icon: Icon, color, courses, desc }) => (
              <Link
                key={title}
                href="/courses"
                className="group block bg-card border border-border rounded-xl p-6 hover:border-primary/40 hover:shadow-md transition-all duration-200"
                data-testid={`category-${title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className={cn("w-10 h-10 rounded-lg bg-muted flex items-center justify-center mb-4", color)}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">{title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{desc}</p>
                <span className="text-xs text-muted-foreground">{courses} courses</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-1">Featured Courses</h2>
              <p className="text-muted-foreground">Start with these — they're the foundation of everything else.</p>
            </div>
            <Button asChild variant="ghost" className="hidden sm:flex">
              <Link href="/courses">
                View all <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredCourses.map(course => (
              <Link
                key={course.id}
                href={`/course/${course.id}`}
                className="group bg-card border border-border rounded-xl overflow-hidden hover:border-primary/40 hover:shadow-lg transition-all duration-200"
                data-testid={`course-card-${course.id}`}
              >
                <div className={cn(
                  "h-1.5 w-full",
                  course.level === "Beginner" ? "bg-green-500" :
                  course.level === "Intermediate" ? "bg-blue-500" :
                  course.level === "Advanced" ? "bg-orange-500" : "bg-purple-500"
                )} />
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <Badge variant="secondary" className={cn(
                      "text-xs",
                      course.level === "Beginner" ? "text-green-600 dark:text-green-400 bg-green-500/10" :
                      course.level === "Intermediate" ? "text-blue-600 dark:text-blue-400 bg-blue-500/10" :
                      course.level === "Advanced" ? "text-orange-600 dark:text-orange-400 bg-orange-500/10" :
                      "text-purple-600 dark:text-purple-400 bg-purple-500/10"
                    )}>
                      {course.level}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{course.duration}</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">{course.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{course.description}</p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{course.lessons} lessons</span>
                    <span className="flex items-center gap-1 text-primary font-medium">
                      Start <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-muted/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-3">What Learners Say</h2>
            <p className="text-muted-foreground">Real results from real students</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TESTIMONIALS.map(({ name, role, text }) => (
              <div key={name} className="bg-card border border-border rounded-xl p-6" data-testid={`testimonial-${name.split(' ')[0].toLowerCase()}`}>
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mb-5 leading-relaxed">&ldquo;{text}&rdquo;</p>
                <div>
                  <div className="font-semibold text-sm text-foreground">{name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 bg-background">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Ready to become an AI Engineer?
          </h2>
          <p className="text-lg text-muted-foreground mb-10">
            Join thousands of learners following the same structured roadmap. Start for free today.
          </p>
          <Button asChild size="lg" className="h-12 px-10 text-base font-semibold" data-testid="button-get-started">
            <Link href="/roadmap">
              Get Started Now
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
