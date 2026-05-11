export type Category = "plastic" | "wood" | "paper";
export type Stage = "Submitted" | "Review" | "Selected" | "Prototype" | "Implemented";
export type SubmitterType = "internal" | "external";

export interface Comment {
  id: string;
  text: string;
  author: string;
  timestamp: number;
}

export interface Idea {
  id: string;
  title: string;
  description: string;
  category: Category;
  status: Stage;
  votes: number;
  comments: Comment[];
  submitterName: string;
  submitterType: SubmitterType;
  impact: string;
  createdAt: number;
}

export const CATEGORIES: Category[] = ["plastic", "wood", "paper"];
export const STAGES: Stage[] = ["Submitted", "Review", "Selected", "Prototype", "Implemented"];

const ideas = new Map<string, Idea>();

export const store = {
  getIdeas: () => Array.from(ideas.values()),
  addIdea: (idea: Omit<Idea, "id" | "createdAt" | "status" | "votes" | "comments">) => {
    const newIdea: Idea = {
      ...idea,
      id: Date.now().toString(),
      createdAt: Date.now(),
      status: "Submitted",
      votes: 0,
      comments: [],
    };
    ideas.set(newIdea.id, newIdea);
  },
  setStatus: (id: string, status: Stage) => {
    const idea = ideas.get(id);
    if (idea) {
      idea.status = status;
    }
  },
  vote: (id: string) => {
    const idea = ideas.get(id);
    if (idea) {
      idea.votes++;
    }
  },
  addVote: (id: string) => {
    const idea = ideas.get(id);
    if (idea) {
      idea.votes++;
    }
  },
  addComment: (id: string, text: string) => {
    const idea = ideas.get(id);
    if (idea) {
      idea.comments.push({
        id: Date.now().toString(),
        text,
        author: "Anonymous",
        timestamp: Date.now(),
      });
    }
  },
  getComments: (id: string) => {
    return ideas.get(id)?.comments || [];
  },
  deleteIdea: (id: string) => {
    ideas.delete(id);
  },
};