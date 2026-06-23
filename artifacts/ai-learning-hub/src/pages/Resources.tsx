import { useState } from "react";
import { ExternalLink, Search, BookOpen, Youtube, FileText, Code2, BookMarked } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RESOURCES } from "@/lib/data";
import { cn } from "@/lib/utils";

type Category = "Book" | "Documentation" | "YouTube" | "Research Paper" | "Cheat Sheet" | "All";

const CATEGORIES: { label: Category; icon: React.ElementType; color: string }[] = [
  { label: "All", icon: BookOpen, color: "text-foreground" },
  { label: "Book", icon: BookMarked, color: "text-amber-500" },
  { label: "Documentation", icon: FileText, color: "text-blue-500" },
  { label: "YouTube", icon: Youtube, color: "text-red-500" },
  { label: "Research Paper", icon: BookOpen, color: "text-purple-500" },
  { label: "Cheat Sheet", icon: Code2, color: "text-green-500" }
];

const CATEGORY_COLORS: Record<string, string> = {
  Book: "text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20",
  Documentation: "text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/20",
  YouTube: "text-red-600 dark:text-red-400 bg-red-500/10 border-red-500/20",
  "Research Paper": "text-purple-600 dark:text-purple-400 bg-purple-500/10 border-purple-500/20",
  "Cheat Sheet": "text-green-600 dark:text-green-400 bg-green-500/10 border-green-500/20"
};

export default function Resources() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filtered = RESOURCES.filter(r => {
    const matchesSearch =
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.description.toLowerCase().includes(search.toLowerCase()) ||
      r.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory = activeCategory === "All" || r.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-muted/20 py-10 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold text-foreground mb-2">Resources</h1>
          <p className="text-muted-foreground mb-6">
            Curated books, documentation, videos, research papers, and cheat sheets to accelerate your learning.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search resources, topics, tags..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pl-9"
                data-testid="input-resource-search"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Category Filters */}
      <div className="border-b border-border bg-background sticky top-16 z-10">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto py-3 no-scrollbar">
            {CATEGORIES.map(({ label, icon: Icon, color }) => {
              const count = label === "All" ? RESOURCES.length : RESOURCES.filter(r => r.category === label).length;
              return (
                <button
                  key={label}
                  onClick={() => setActiveCategory(label)}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors",
                    activeCategory === label
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                  data-testid={`filter-${label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <Icon className={cn("w-3.5 h-3.5", activeCategory === label ? "text-primary-foreground" : color)} />
                  {label}
                  <span className={cn("text-xs", activeCategory === label ? "text-primary-foreground/70" : "text-muted-foreground")}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Resources Grid */}
      <div className="max-w-5xl mx-auto px-4 py-10">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <BookOpen className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-muted-foreground">No resources match your search.</p>
            <Button variant="ghost" className="mt-3" onClick={() => { setSearch(""); setActiveCategory("All"); }}>
              Clear filters
            </Button>
          </div>
        ) : (
          <>
            <p className="text-sm text-muted-foreground mb-6">{filtered.length} resource{filtered.length !== 1 ? "s" : ""} found</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map(resource => {
                const Icon = CATEGORIES.find(c => c.label === resource.category)?.icon || BookOpen;
                const iconColor = CATEGORIES.find(c => c.label === resource.category)?.color || "text-foreground";
                return (
                  <a
                    key={resource.id}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-card border border-border rounded-xl p-5 hover:border-primary/40 hover:shadow-lg transition-all flex flex-col"
                    data-testid={`resource-${resource.id}`}
                  >
                    {/* Top */}
                    <div className="flex items-start justify-between mb-3">
                      <div className={cn("w-9 h-9 rounded-lg bg-muted flex items-center justify-center flex-shrink-0", iconColor)}>
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={cn("text-xs border", CATEGORY_COLORS[resource.category])}>
                          {resource.category}
                        </Badge>
                        <ExternalLink className="w-3.5 h-3.5 text-muted-foreground/40 group-hover:text-primary transition-colors" />
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="font-semibold text-sm text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {resource.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed flex-1 line-clamp-3 mb-4">
                      {resource.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1">
                      {resource.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="text-xs bg-muted text-muted-foreground rounded px-2 py-0.5">{tag}</span>
                      ))}
                    </div>
                  </a>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
