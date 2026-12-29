export type NavView =
  | "dashboard"
  | "clauses"
  | "reader"
  | "graph"
  | "whats-new"
  | "event-queue"
  | "recall"
  | "keywords";

export interface Subsection {
  number: string;
  title: string;
  page: number;
}

export interface CatalogEntry {
  id: string;
  kind: "clause" | "annex";
  number: string;
  title: string;
  part: string;
  status: string;
  category: string;
  categoryLabel: string;
  importance: "Essential" | "Core" | "Advanced" | "Reference";
  complexity: "simple" | "moderate" | "complex";
  page: number;
  endPage: number;
  pageCount: number;
  summary: string;
  pdfExcerpt: string;
  relatedLinks: string[];
  subsections: Subsection[];
}

export interface KeywordEntry {
  keyword: string;
  category: string;
}

export interface Delta2023 {
  id: string;
  title: string;
  clause: string;
  impact: "High" | "Medium" | "Low";
  summary: string;
  before: string;
  after: string;
  wikiSlug: string;
  pdfHits2017: number;
  pdfHits2023: number;
}

export interface LrmCatalog {
  standard: string;
  title: string;
  totalPages: number;
  clauseCount: number;
  annexCount: number;
  subsectionCount: number;
  keywordCount: number;
  categories: Record<string, string>;
  entries: CatalogEntry[];
  keywords: KeywordEntry[];
  deltas2023: Delta2023[];
}

export interface WikiArticle {
  slug: string;
  filePath: string;
  title: string;
  category: string;
  tags: string[];
  complexity: string;
  importance: string;
  clause: string;
  pages: string;
  links: string[];
  backlinks: string[];
  content: string;
}

export interface GraphNode {
  id: string;
  type: "article" | "topic" | "entity" | "claim" | "source";
  name: string;
  filePath?: string;
  summary: string;
  tags: string[];
  complexity: string;
  layer?: string;
}

export interface GraphEdge {
  source: string;
  target: string;
  type: string;
  direction?: string;
  weight?: number;
}

export interface GraphLayer {
  id: string;
  name: string;
  description?: string;
  nodeIds: string[];
}

export interface TourStep {
  order: number;
  title: string;
  description: string;
  nodeIds: string[];
}

export interface KnowledgeGraph {
  kind: string;
  project?: {
    name?: string;
    description?: string;
  };
  nodes: GraphNode[];
  edges: GraphEdge[];
  layers?: GraphLayer[];
  tour?: TourStep[];
}
