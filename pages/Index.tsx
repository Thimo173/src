import { useEffect, useMemo, useState } from "react";
import { Leaf, Recycle, TreePine, FileText, ArrowUp, MessageCircle, Sparkles, Plus, TrendingUp, Building2, Users, Shield, Eye, Trash2 } from "../lucide-react";
import heroImg from "@/assets/hero.PNG";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { toast } from "@/hooks/use-toast";
import { store, STAGES, CATEGORIES, type Idea, type Category, type Stage, type Comment, type SubmitterType } from "@/lib/ecogu-store";

const categoryMeta: Record<Category, { icon: typeof Leaf; label: string; color: string }> = {
  plastic: { icon: Recycle, label: "Plastic", color: "bg-sky-100 text-sky-900 dark:bg-sky-950 dark:text-sky-200" },
  wood: { icon: TreePine, label: "Wood", color: "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200" },
  paper: { icon: FileText, label: "Paper", color: "bg-stone-100 text-stone-900 dark:bg-stone-900 dark:text-stone-200" },
};

const stageColor: Record<Stage, string> = {
  Submitted: "bg-muted text-muted-foreground",
  Review: "bg-accent/20 text-accent-foreground border border-accent/40",
  Selected: "bg-primary/15 text-primary border border-primary/30",
  Prototype: "bg-primary/25 text-primary border border-primary/40",
  Implemented: "bg-primary text-primary-foreground",
};

type ViewMode = "admin" | "external";
const VIEW_KEY = "ecogu.viewMode";

const Index = () => {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [filter, setFilter] = useState<"all" | Category>("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>(
    () => (typeof localStorage !== "undefined" && (localStorage.getItem(VIEW_KEY) as ViewMode)) || "admin"
  );

  const isAdmin = viewMode === "admin";

  const toggleView = () => {
    const next: ViewMode = isAdmin ? "external" : "admin";
    setViewMode(next);
    localStorage.setItem(VIEW_KEY, next);
  };

  const refresh = () => setIdeas(store.getIdeas());
  useEffect(() => {
    refresh();
  }, []);

  const visibleIdeas = ideas;

  const filtered = useMemo(
    () => (filter === "all" ? visibleIdeas : visibleIdeas.filter((i) => i.category === filter)),
    [visibleIdeas, filter]
  );

  const stats = useMemo(() => {
    const total = visibleIdeas.length;
    const votes = visibleIdeas.reduce((s, i) => s + i.votes, 0);
    const inPipeline = visibleIdeas.filter((i) => i.status !== "Submitted").length;
    return { total, votes, inPipeline };
  }, [visibleIdeas]);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/60 backdrop-blur-md bg-background/80 sticky top-0 z-40">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center shadow-[var(--shadow-elegant)]">
              <Leaf className="w-5 h-5 text-primary-foreground" />
            </div>
            <div className="leading-tight">
              <div className="font-bold tracking-tight">ECOGU</div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Open Innovation</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={toggleView} title="Switch view mode">
              {isAdmin ? <Shield className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              <span className="hidden sm:inline">{isAdmin ? "Admin view" : "External view"}</span>
            </Button>
            <SubmitDialog open={dialogOpen} setOpen={setDialogOpen} onCreated={refresh} />
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[var(--gradient-soft)]" />
        <div className="container mx-auto px-4 py-12 md:py-20 relative grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <Badge className="bg-primary/10 text-primary hover:bg-primary/15 border-0">
              <Sparkles className="w-3 h-3 mr-1" /> Circular materials platform
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]">
              Ideas that turn <span className="text-primary">waste</span> into wonder.
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl">
              Submit, vote, and shepherd sustainability ideas across plastic, wood and paper through a clear stage-gate pipeline.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" onClick={() => setDialogOpen(true)} className="shadow-[var(--shadow-elegant)]">
                <Plus className="w-4 h-4" /> Submit an idea
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#ideas">Browse ideas</a>
              </Button>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-4 max-w-md">
              <Stat label="Ideas" value={stats.total} />
              <Stat label="Votes" value={stats.votes} />
              <Stat label="In pipeline" value={stats.inPipeline} />
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-accent/20 blur-3xl rounded-full" />
            <img
              src={heroImg}
              alt="Circular materials abstract illustration"
              width={1536}
              height={1024}
              className="relative rounded-2xl shadow-[var(--shadow-elegant)] aspect-[3/2] object-cover"
            />
          </div>
        </div>
      </section>

      <section id="ideas" className="container mx-auto px-4 py-10">
        <Tabs defaultValue="dashboard" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="progress">Progress tracker</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Idea dashboard</h2>
                <p className="text-muted-foreground text-sm">Vote, comment, and move ideas through the stage gate.</p>
              </div>
              <div className="flex gap-2 flex-wrap">
                <FilterChip active={filter === "all"} onClick={() => setFilter("all")}>All</FilterChip>
                {CATEGORIES.map((c) => {
                  const Icon = categoryMeta[c].icon;
                  return (
                    <FilterChip key={c} active={filter === c} onClick={() => setFilter(c)}>
                      <Icon className="w-3.5 h-3.5" /> {categoryMeta[c].label}
                    </FilterChip>
                  );
                })}
              </div>
            </div>

            {filtered.length === 0 ? (
              <Card className="p-12 text-center border-dashed">
                <p className="text-muted-foreground">No ideas yet in this category. Be the first!</p>
              </Card>
            ) : (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {filtered.map((idea) => (
                  <IdeaCard key={idea.id} idea={idea} onChange={refresh} isAdmin={isAdmin} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="progress">
            <ProgressTracker ideas={visibleIdeas} isAdmin={isAdmin} onChange={refresh} />
          </TabsContent>
        </Tabs>
      </section>

      <footer className="border-t border-border/60 mt-16 py-8 text-center text-sm text-muted-foreground">
        ECOGU Open Innovation Platform · Circular by design
      </footer>
    </div>
  );
};

const Stat = ({ label, value }: { label: string; value: number }) => (
  <div>
    <div className="text-2xl font-bold text-primary">{value}</div>
    <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
  </div>
);

const FilterChip = ({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <button
    onClick={onClick}
    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
      active
        ? "bg-primary text-primary-foreground shadow-[var(--shadow-elegant)]"
        : "bg-secondary text-secondary-foreground hover:bg-secondary/70"
    }`}
  >
    {children}
  </button>
);

const IdeaCard = ({ idea, onChange, isAdmin }: { idea: Idea; onChange: () => void; isAdmin: boolean }) => {
  const meta = categoryMeta[idea.category];
  const Icon = meta.icon;
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState<Comment[]>([]);
  const [text, setText] = useState("");

  const loadComments = () => setComments(store.getComments(idea.id));
  useEffect(() => {
    if (showComments) loadComments();
  }, [showComments, idea.id]);

  return (
    <Card className="group hover:shadow-[var(--shadow-elegant)] transition-[var(--transition-smooth)] flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <Badge className={`${meta.color} border-0`}>
            <Icon className="w-3 h-3 mr-1" /> {meta.label}
          </Badge>
          <Badge className={`${stageColor[idea.status]} border-0 text-[10px] uppercase tracking-wider`}>
            {idea.status}
          </Badge>
        </div>
        <CardTitle className="text-lg leading-snug mt-2">{idea.title}</CardTitle>
        <div className="text-xs text-muted-foreground flex items-center gap-1.5 mt-1">
          {idea.submitterType === "internal" ? <Building2 className="w-3 h-3" /> : <Users className="w-3 h-3" />}
          {idea.submitterName} · {idea.submitterType}
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-4">
        <p className="text-sm text-muted-foreground line-clamp-3">{idea.description}</p>
        <div className="rounded-lg bg-secondary/50 p-3 text-xs text-secondary-foreground">
          <div className="font-semibold mb-1 flex items-center gap-1.5">
            <TrendingUp className="w-3 h-3" /> Sustainability impact
          </div>
          {idea.impact}
        </div>

        <div className="flex items-center gap-2 mt-auto">
          <Button size="sm" variant="outline" onClick={() => { store.vote(idea.id); onChange(); }}>
            <ArrowUp className="w-4 h-4" /> {idea.votes}
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setShowComments((s) => !s)}>
            <MessageCircle className="w-4 h-4" /> Comments
          </Button>
          {isAdmin && (
            <Button
              size="sm"
              variant="ghost"
              className="text-destructive hover:text-destructive hover:bg-destructive/10"
              onClick={() => {
                if (confirm(`Delete "${idea.title}"? This cannot be undone.`)) {
                  store.deleteIdea(idea.id);
                  toast({ title: "Idea deleted" });
                  onChange();
                }
              }}
              title="Delete idea"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
          <div className="ml-auto">
            {isAdmin ? (
              <Select value={idea.status} onValueChange={(v) => { store.setStatus(idea.id, v as Stage); onChange(); }}>
                <SelectTrigger className="h-8 text-xs w-[120px]"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {STAGES.map((s) => (
                    <SelectItem key={s} value={s} className="text-xs">{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <Badge variant="outline" className="text-[10px] uppercase tracking-wider">{idea.status}</Badge>
            )}
          </div>
        </div>

        {showComments && (
          <div className="border-t pt-3 space-y-2">
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {comments.length === 0 && (
                <p className="text-xs text-muted-foreground italic">No comments yet.</p>
              )}
              {comments.map((c) => (
                <div key={c.id} className="text-sm bg-muted/50 rounded-md px-3 py-2">{c.text}</div>
              ))}
            </div>
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                if (!text.trim()) return;
                store.addComment(idea.id, text.trim());
                setText("");
                loadComments();
              }}
            >
              <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a comment..." className="h-8 text-sm" />
              <Button size="sm" type="submit">Post</Button>
            </form>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

const SubmitDialog = ({
  open,
  setOpen,
  onCreated,
}: {
  open: boolean;
  setOpen: (b: boolean) => void;
  onCreated: () => void;
}) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<Category>("plastic");
  const [impact, setImpact] = useState("");
  const [submitterName, setSubmitterName] = useState("");
  const [submitterType, setSubmitterType] = useState<SubmitterType>("internal");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !impact.trim() || !submitterName.trim()) {
      toast({ title: "Please fill all fields", variant: "destructive" });
      return;
    }
    store.addIdea({
      title: title.trim(),
      description: description.trim(),
      category,
      impact: impact.trim(),
      submitterName: submitterName.trim(),
      submitterType,
    });
    toast({ title: "Idea submitted!", description: "Your idea is now in the dashboard." });
    setTitle(""); setDescription(""); setImpact(""); setSubmitterName("");
    setCategory("plastic"); setSubmitterType("internal");
    setOpen(false);
    onCreated();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button><Plus className="w-4 h-4" /> New idea</Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader><DialogTitle>Submit a new idea</DialogTitle></DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="A short, punchy title" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="desc">Description</Label>
            <Textarea id="desc" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe the idea, problem, and proposed solution" rows={4} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label>Category</Label>
              <Select value={category} onValueChange={(v) => setCategory(v as Category)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c}>{categoryMeta[c].label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Submitter type</Label>
              <Select value={submitterType} onValueChange={(v) => setSubmitterType(v as SubmitterType)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="internal">Internal (employee)</SelectItem>
                  <SelectItem value="external">External (partner/public)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="submitter">Your name / organization</Label>
            <Input id="submitter" value={submitterName} onChange={(e) => setSubmitterName(e.target.value)} placeholder="e.g. Jane Doe or Acme Co." />
          </div>
          <div className="space-y-2">
            <Label htmlFor="impact">Sustainability impact</Label>
            <Textarea id="impact" value={impact} onChange={(e) => setImpact(e.target.value)} placeholder="Quantify or describe the environmental benefit" rows={2} />
          </div>
          <Button type="submit" className="w-full">Submit idea</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

const STAGE_PROGRESS: Record<Stage, number> = {
  Submitted: 10,
  Review: 30,
  Selected: 55,
  Prototype: 80,
  Implemented: 100,
};

const ProgressTracker = ({
  ideas,
  isAdmin,
  onChange,
}: {
  ideas: Idea[];
  isAdmin: boolean;
  onChange: () => void;
}) => {
  const [audience, setAudience] = useState<"all" | SubmitterType>("all");
  const list = isAdmin
    ? ideas.filter((i) => audience === "all" || i.submitterType === audience)
    : ideas;

  const counts = {
    internal: ideas.filter((i) => i.submitterType === "internal").length,
    external: ideas.filter((i) => i.submitterType === "external").length,
  };

  const stageBreakdown = STAGES.map((s) => ({
    stage: s,
    count: list.filter((i) => i.status === s).length,
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Progress tracker</h2>
          <p className="text-muted-foreground text-sm">
            {isAdmin
              ? "Follow every idea — from internal teams and external partners — through the stage gate."
              : "Track the progress of ideas submitted by external partners and the public."}
          </p>
        </div>
        {isAdmin && (
          <div className="flex gap-2">
            <FilterChip active={audience === "all"} onClick={() => setAudience("all")}>
              All ({ideas.length})
            </FilterChip>
            <FilterChip active={audience === "internal"} onClick={() => setAudience("internal")}>
              <Building2 className="w-3.5 h-3.5" /> Internal ({counts.internal})
            </FilterChip>
            <FilterChip active={audience === "external"} onClick={() => setAudience("external")}>
              <Users className="w-3.5 h-3.5" /> External ({counts.external})
            </FilterChip>
          </div>
        )}
      </div>

      <div className="grid gap-3 md:grid-cols-5">
        {stageBreakdown.map(({ stage, count }) => (
          <Card key={stage} className="p-4">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{stage}</div>
            <div className="text-3xl font-bold text-primary mt-1">{count}</div>
          </Card>
        ))}
      </div>

      <Card>
        <CardContent className="p-0 divide-y">
          {list.length === 0 && (
            <div className="p-8 text-center text-sm text-muted-foreground">No ideas in this view yet.</div>
          )}
          {list.map((idea) => {
            const meta = categoryMeta[idea.category];
            const Icon = meta.icon;
            const pct = STAGE_PROGRESS[idea.status];
            return (
              <div key={idea.id} className="p-4 md:p-5 grid md:grid-cols-[1fr_auto] gap-4 items-center">
                <div className="space-y-2 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge className={`${meta.color} border-0`}>
                      <Icon className="w-3 h-3 mr-1" /> {meta.label}
                    </Badge>
                    <Badge
                      variant="outline"
                      className={
                        idea.submitterType === "internal"
                          ? "border-primary/40 text-primary"
                          : "border-accent text-accent-foreground"
                      }
                    >
                      {idea.submitterType === "internal" ? (
                        <Building2 className="w-3 h-3 mr-1" />
                      ) : (
                        <Users className="w-3 h-3 mr-1" />
                      )}
                      {idea.submitterName}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      · {new Date(idea.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="font-semibold truncate">{idea.title}</div>
                  <div className="flex items-center gap-3">
                    <Progress value={pct} className="h-2 flex-1" />
                    <span className="text-xs text-muted-foreground tabular-nums w-10 text-right">{pct}%</span>
                  </div>
                </div>
                {isAdmin ? (
                  <Select value={idea.status} onValueChange={(v) => { store.setStatus(idea.id, v as Stage); onChange(); }}>
                    <SelectTrigger className="h-8 text-xs w-[130px] justify-self-start md:justify-self-end">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {STAGES.map((s) => (
                        <SelectItem key={s} value={s} className="text-xs">{s}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : (
                  <Badge className={`${stageColor[idea.status]} border-0 text-[10px] uppercase tracking-wider justify-self-start md:justify-self-end`}>
                    {idea.status}
                  </Badge>
                )}
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
};

export default Index;
