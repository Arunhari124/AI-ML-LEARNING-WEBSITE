import { useState } from "react";
import { Link, useParams } from "wouter";
import { ArrowLeft, CheckCircle2, Circle, BookmarkCheck, Bookmark, ExternalLink, ChevronDown, ChevronUp, Download, Code } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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

export default function CourseDetail() {
  const { id } = useParams<{ id: string }>();
  const course = COURSES.find(c => c.id === id);
  const { isCourseComplete, isBookmarked, completeCourse, uncompleteCourse, bookmark } = useProgress();
  const [expandedExercise, setExpandedExercise] = useState<number | null>(null);
  const [codeValue, setCodeValue] = useState("# Write your code here\n\n");
  const [showCertModal, setShowCertModal] = useState(false);
  const [certName, setCertName] = useState("");

  if (!course) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-muted-foreground">Course not found.</p>
        <Button asChild variant="outline"><Link href="/courses"><ArrowLeft className="w-4 h-4 mr-2" />Back to Courses</Link></Button>
      </div>
    );
  }

  const completed = isCourseComplete(course.id);
  const bookmarked = isBookmarked(course.id);

  const handleToggleComplete = () => {
    if (completed) {
      uncompleteCourse(course.id);
    } else {
      completeCourse(course.id);
    }
  };

  const downloadCertificate = () => {
    const name = certName || "Your Name";
    const canvas = document.createElement("canvas");
    canvas.width = 1000;
    canvas.height = 700;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, 1000, 700);
    grad.addColorStop(0, "#0f0f1a");
    grad.addColorStop(1, "#1a0f2e");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1000, 700);

    ctx.strokeStyle = "#7c3aed";
    ctx.lineWidth = 8;
    ctx.strokeRect(20, 20, 960, 660);
    ctx.strokeStyle = "#7c3aed44";
    ctx.lineWidth = 2;
    ctx.strokeRect(30, 30, 940, 640);

    ctx.fillStyle = "#a78bfa";
    ctx.font = "bold 18px Arial";
    ctx.textAlign = "center";
    ctx.fillText("AI LEARNING HUB", 500, 90);

    ctx.fillStyle = "#e2e8f0";
    ctx.font = "28px Arial";
    ctx.fillText("Certificate of Completion", 500, 150);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "18px Arial";
    ctx.fillText("This certifies that", 500, 220);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 48px Arial";
    ctx.fillText(name, 500, 300);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "18px Arial";
    ctx.fillText("has successfully completed", 500, 360);

    ctx.fillStyle = "#a78bfa";
    ctx.font = "bold 32px Arial";
    ctx.fillText(course.title, 500, 420);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "16px Arial";
    ctx.fillText(`Completed on ${new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}`, 500, 480);

    ctx.fillStyle = "#7c3aed";
    ctx.fillRect(200, 560, 240, 2);
    ctx.fillRect(560, 560, 240, 2);
    ctx.fillStyle = "#94a3b8";
    ctx.font = "12px Arial";
    ctx.fillText("Student Signature", 320, 590);
    ctx.fillText("AI Learning Hub", 680, 590);

    const a = document.createElement("a");
    a.download = `certificate-${course.id}.png`;
    a.href = canvas.toDataURL("image/png");
    a.click();
    setShowCertModal(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-muted/20 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Button asChild variant="ghost" size="sm">
              <Link href="/courses"><ArrowLeft className="w-4 h-4 mr-1" />Courses</Link>
            </Button>
            <span className="text-muted-foreground/40">·</span>
            <span className="text-sm text-muted-foreground">#{course.order}</span>
          </div>
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <Badge className={cn("text-xs border", LEVEL_COLORS[course.level])}>{course.level}</Badge>
                <span className="text-xs text-muted-foreground">{course.duration}</span>
                <span className="text-xs text-muted-foreground">·</span>
                <span className="text-xs text-muted-foreground">{course.lessons} lessons</span>
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-2">{course.title}</h1>
              <p className="text-muted-foreground">{course.description}</p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <Button
                variant="outline"
                size="icon"
                onClick={() => bookmark(course.id)}
                data-testid="button-bookmark"
              >
                {bookmarked ? <BookmarkCheck className="w-4 h-4 text-primary" /> : <Bookmark className="w-4 h-4" />}
              </Button>
              <Button
                onClick={handleToggleComplete}
                variant={completed ? "outline" : "default"}
                className={cn(completed && "border-green-500 text-green-600 dark:text-green-400")}
                data-testid="button-complete-course"
              >
                {completed ? (
                  <><CheckCircle2 className="w-4 h-4 mr-2" />Completed</>
                ) : (
                  <><Circle className="w-4 h-4 mr-2" />Mark Complete</>
                )}
              </Button>
            </div>
          </div>
          {completed && (
            <div className="mt-4">
              <Button
                size="sm"
                variant="outline"
                className="border-primary/30 text-primary hover:bg-primary/10"
                onClick={() => setShowCertModal(true)}
                data-testid="button-download-certificate"
              >
                <Download className="w-4 h-4 mr-2" />
                Download Certificate
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Tabs defaultValue="overview">
          <TabsList className="mb-8 flex flex-wrap h-auto gap-1">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="theory">Theory Notes</TabsTrigger>
            <TabsTrigger value="exercises">Exercises</TabsTrigger>
            <TabsTrigger value="quiz">Quiz</TabsTrigger>
            <TabsTrigger value="code">Code Editor</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="bg-card border border-border rounded-xl p-6">
              <h2 className="font-semibold text-foreground mb-3">About This Course</h2>
              <p className="text-muted-foreground leading-relaxed">{course.overview}</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-6">
              <h2 className="font-semibold text-foreground mb-4">Learning Objectives</h2>
              <ul className="space-y-3">
                {course.objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-sm text-foreground">{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-card border border-border rounded-xl p-6">
              <h2 className="font-semibold text-foreground mb-4">Topics Covered</h2>
              <div className="flex flex-wrap gap-2">
                {course.topics.map(topic => (
                  <Badge key={topic} variant="secondary" className="text-sm">{topic}</Badge>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Theory Tab */}
          <TabsContent value="theory">
            <div className="bg-card border border-border rounded-xl p-6">
              <h2 className="font-semibold text-foreground mb-6">Theory Notes</h2>
              <div className="prose prose-sm dark:prose-invert max-w-none">
                {course.theoryNotes.split('\n').map((line, i) => {
                  if (line.startsWith('# ')) return <h1 key={i} className="text-2xl font-bold text-foreground mt-6 mb-3">{line.slice(2)}</h1>;
                  if (line.startsWith('## ')) return <h2 key={i} className="text-xl font-semibold text-foreground mt-5 mb-2">{line.slice(3)}</h2>;
                  if (line.startsWith('### ')) return <h3 key={i} className="text-lg font-medium text-foreground mt-4 mb-2">{line.slice(4)}</h3>;
                  if (line.startsWith('- ')) return <li key={i} className="text-muted-foreground ml-4 mb-1 text-sm">{line.slice(2)}</li>;
                  if (line.startsWith('```')) return <div key={i} className={line === '```' ? 'rounded-b-lg' : 'bg-muted rounded-t-lg px-4 pt-3 mt-4 font-mono text-xs text-foreground'} />;
                  if (line === '') return <div key={i} className="h-2" />;
                  return <p key={i} className="text-sm text-muted-foreground leading-relaxed">{line}</p>;
                })}
              </div>
              <div className="mt-6 bg-muted/50 rounded-xl overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2 bg-muted border-b border-border">
                  <span className="text-xs font-medium text-muted-foreground">Code Examples</span>
                  <Code className="w-3.5 h-3.5 text-muted-foreground" />
                </div>
                <pre className="p-4 overflow-x-auto text-xs font-mono text-foreground">
                  <code>{course.theoryNotes.split('```python')[1]?.split('```')[0] || "# No standalone code snippet in this section"}</code>
                </pre>
              </div>
            </div>
          </TabsContent>

          {/* Exercises Tab */}
          <TabsContent value="exercises" className="space-y-4">
            <div className="text-sm text-muted-foreground mb-4">
              Practice exercises to reinforce what you&apos;ve learned. Try to solve each one before checking hints.
            </div>
            {course.practiceExercises.map((ex, i) => (
              <div key={i} className="bg-card border border-border rounded-xl overflow-hidden" data-testid={`exercise-${i}`}>
                <button
                  className="w-full flex items-center justify-between p-5 hover:bg-muted/30 transition-colors"
                  onClick={() => setExpandedExercise(expandedExercise === i ? null : i)}
                >
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold flex-shrink-0">
                      {i + 1}
                    </div>
                    <span className="font-medium text-foreground">{ex.title}</span>
                  </div>
                  {expandedExercise === i ? (
                    <ChevronUp className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  )}
                </button>
                {expandedExercise === i && (
                  <div className="px-5 pb-5 border-t border-border">
                    <p className="text-sm text-muted-foreground mt-4 leading-relaxed">{ex.description}</p>
                    <Button
                      size="sm"
                      variant="outline"
                      className="mt-4"
                      onClick={() => {
                        const tab = document.querySelector('[data-state="inactive"][value="code"]') as HTMLButtonElement;
                        if (tab) tab.click();
                        setCodeValue(`# Exercise: ${ex.title}\n# ${ex.description}\n\n# Your solution here:\n\n`);
                      }}
                    >
                      <Code className="w-3.5 h-3.5 mr-2" />
                      Open in Code Editor
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </TabsContent>

          {/* Quiz Tab */}
          <TabsContent value="quiz">
            <QuizTab course={course} />
          </TabsContent>

          {/* Code Editor Tab */}
          <TabsContent value="code">
            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 bg-muted border-b border-border">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                  <span className="ml-2 text-xs text-muted-foreground font-mono">practice.py</span>
                </div>
                <span className="text-xs text-muted-foreground">Python 3</span>
              </div>
              <textarea
                value={codeValue}
                onChange={e => setCodeValue(e.target.value)}
                className="w-full h-80 p-4 bg-[#0d1117] dark:bg-[#0d1117] text-green-400 font-mono text-sm resize-none outline-none border-none focus:ring-0 focus:outline-none"
                spellCheck={false}
                data-testid="textarea-code-editor"
                placeholder="# Write your Python code here..."
              />
              <div className="px-4 py-3 border-t border-border bg-muted/30 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">This is a code editor — execution is not available in the browser. Use Python locally to run your code.</span>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setCodeValue("# Write your code here\n\n")}
                >
                  Clear
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* Resources Tab */}
          <TabsContent value="resources" className="space-y-3">
            {course.resources.map((res, i) => (
              <a
                key={i}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between bg-card border border-border rounded-xl p-4 hover:border-primary/40 hover:shadow-md transition-all group"
                data-testid={`resource-link-${i}`}
              >
                <div>
                  <div className="font-medium text-sm text-foreground group-hover:text-primary transition-colors">{res.title}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{res.type}</div>
                </div>
                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
              </a>
            ))}
          </TabsContent>
        </Tabs>
      </div>

      {/* Certificate Modal */}
      {showCertModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={() => setShowCertModal(false)}>
          <div className="bg-card border border-border rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl" onClick={e => e.stopPropagation()}>
            <h2 className="text-xl font-bold text-foreground mb-2">Download Certificate</h2>
            <p className="text-sm text-muted-foreground mb-6">Enter your name as it should appear on the certificate.</p>
            <input
              type="text"
              value={certName}
              onChange={e => setCertName(e.target.value)}
              placeholder="Your full name"
              className="w-full border border-border rounded-lg px-4 py-2.5 text-sm bg-background text-foreground mb-4 outline-none focus:ring-2 focus:ring-primary/40"
              data-testid="input-cert-name"
            />
            <div className="flex gap-3">
              <Button onClick={downloadCertificate} className="flex-1" data-testid="button-confirm-cert">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
              <Button variant="outline" onClick={() => setShowCertModal(false)} className="flex-1">Cancel</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function QuizTab({ course }: { course: ReturnType<typeof COURSES.find> & {} }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState<Record<string, number>>({});
  const { recordQuizScore } = useProgress();

  if (!course) return null;

  const score = submitted
    ? course.quiz.filter(q => answers[q.id] === q.correctIndex).length
    : 0;

  const handleSubmit = () => {
    setSubmitted(true);
    recordQuizScore(course.id, score, course.quiz.length);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setTimeLeft({});
  };

  const pct = Math.round((score / course.quiz.length) * 100);
  const passed = pct >= 70;

  return (
    <div className="space-y-5">
      {!submitted && (
        <div className="bg-card border border-border rounded-xl p-4 text-sm text-muted-foreground">
          {course.quiz.length} multiple-choice questions · Pass score: 70% · Select one answer per question
        </div>
      )}

      {submitted && (
        <div className={cn(
          "rounded-xl p-6 text-center border",
          passed ? "bg-green-500/10 border-green-500/20" : "bg-red-500/10 border-red-500/20"
        )}>
          <div className="text-4xl font-bold mb-2" style={{ color: passed ? "rgb(34 197 94)" : "rgb(239 68 68)" }}>
            {score}/{course.quiz.length}
          </div>
          <div className="text-lg font-semibold text-foreground mb-1">{pct}% — {passed ? "Passed!" : "Keep Practicing"}</div>
          <p className="text-sm text-muted-foreground mb-4">
            {passed ? "Great work! Your score has been recorded." : "Review the explanations below and try again."}
          </p>
          <div className="flex gap-3 justify-center">
            <Button variant="outline" size="sm" onClick={handleReset}>Try Again</Button>
          </div>
        </div>
      )}

      {course.quiz.map((q, qi) => {
        const selected = answers[q.id];
        const isCorrect = submitted && selected === q.correctIndex;
        const isWrong = submitted && selected !== undefined && selected !== q.correctIndex;
        return (
          <div
            key={q.id}
            className={cn(
              "bg-card border rounded-xl p-5",
              submitted && isCorrect ? "border-green-500/30" :
              submitted && isWrong ? "border-red-500/30" :
              "border-border"
            )}
            data-testid={`quiz-question-${qi}`}
          >
            <div className="flex items-start gap-3 mb-4">
              <span className="text-xs font-bold text-muted-foreground bg-muted rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">
                {qi + 1}
              </span>
              <p className="font-medium text-foreground text-sm leading-relaxed">{q.question}</p>
            </div>
            <div className="space-y-2 ml-9">
              {q.options.map((opt, oi) => {
                const chosen = selected === oi;
                const isCorrectOpt = q.correctIndex === oi;
                return (
                  <button
                    key={oi}
                    disabled={submitted}
                    onClick={() => !submitted && setAnswers(prev => ({ ...prev, [q.id]: oi }))}
                    className={cn(
                      "w-full text-left text-sm px-4 py-2.5 rounded-lg border transition-all",
                      !submitted && chosen ? "border-primary bg-primary/10 text-primary" :
                      !submitted && !chosen ? "border-border hover:border-muted-foreground/40 text-foreground" :
                      submitted && isCorrectOpt ? "border-green-500 bg-green-500/10 text-green-600 dark:text-green-400" :
                      submitted && chosen && !isCorrectOpt ? "border-red-500 bg-red-500/10 text-red-500" :
                      "border-border text-muted-foreground"
                    )}
                    data-testid={`quiz-option-${qi}-${oi}`}
                  >
                    <span className="font-medium mr-2">{String.fromCharCode(65 + oi)}.</span>
                    {opt}
                  </button>
                );
              })}
            </div>
            {submitted && (
              <div className="mt-4 ml-9 p-3 bg-muted/50 rounded-lg text-xs text-muted-foreground">
                <span className="font-semibold text-foreground">Explanation: </span>
                {q.explanation}
              </div>
            )}
          </div>
        );
      })}

      {!submitted && (
        <Button
          onClick={handleSubmit}
          disabled={Object.keys(answers).length < course.quiz.length}
          className="w-full"
          data-testid="button-submit-quiz"
        >
          Submit Quiz ({Object.keys(answers).length}/{course.quiz.length} answered)
        </Button>
      )}
    </div>
  );
}
