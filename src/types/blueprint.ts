// ─── Enums ───────────────────────────────────────────────────────────

export enum ProjectType {
  Website = 'website',
  WebApp = 'web-app',
  Android = 'android',
  iOS = 'ios',
  Desktop = 'desktop',
  API = 'api',
  BrowserExtension = 'browser-extension',
  AIProduct = 'ai-product',
  CLI = 'cli',
  Custom = 'custom',
}

export enum BusinessModel {
  SaaS = 'saas',
  Marketplace = 'marketplace',
  Ecommerce = 'ecommerce',
  Subscription = 'subscription',
  Freemium = 'freemium',
  AdSupported = 'ad-supported',
  OpenSource = 'open-source',
  Enterprise = 'enterprise',
  Custom = 'custom',
}

export enum Difficulty {
  Beginner = 'beginner',
  Intermediate = 'intermediate',
  Advanced = 'advanced',
  Expert = 'expert',
}

export enum ValidationSeverity {
  Error = 'error',
  Warning = 'warning',
  Info = 'info',
}

// ─── Builder Section ─────────────────────────────────────────────────

export enum BuilderSectionId {
  ProjectBasics = 'project-basics',
  Platforms = 'platforms',
  Technology = 'technology',
  Features = 'features',
  Integrations = 'integrations',
  Quality = 'quality',
}

export interface BuilderSection {
  id: BuilderSectionId;
  label: string;
  icon: string;
  description: string;
  requiredFields: string[];
}

// ─── Universal Option ────────────────────────────────────────────────

export interface Option {
  id: string;
  name: string;
  description: string;
  category: string;
  bestUseCases: string[];
  advantages: string[];
  limitations: string[];
  compatibleWith: string[];
  alternatives: string[];
  difficulty: Difficulty;
  popularity: number; // 0-100
  recommendationScore: number; // 0-100
  tags: string[];
  docsUrl?: string;
  icon?: string;
  futureNotes?: string;
}

// ─── Project Basics ──────────────────────────────────────────────────

export interface ProjectBasics {
  name: string;
  description: string;
  domainNotes?: string;
  category: string;
  industry: string;
  projectType: ProjectType | null;
  targetPlatforms: ProjectType[];
  targetAudience: string;
  businessModel: BusinessModel | null;
}

// ─── Technology Selection ────────────────────────────────────────────

export interface TechnologySelection {
  frontend: string[];
  backend: string[];
  mobile: string[];
  desktop: string[];
  database: string[];
  storage: string[];
  orm: string[];
  authentication: string[];
  hosting: string[];
  cdn: string[];
  cache: string[];
  queue: string[];
  search: string[];
  monitoring: string[];
}

// ─── Feature Selection ───────────────────────────────────────────────

export interface FeatureSelection {
  selected: string[];
}

// ─── Integration Selection ───────────────────────────────────────────

export interface IntegrationSelection {
  selected: string[];
}

// ─── Quality Config ──────────────────────────────────────────────────

export interface QualityConfig {
  security: string[];
  performance: string[];
  seo: string[];
  accessibility: string[];
  testing: string[];
  monitoring: string[];
  deployment: string[];
}

// ─── Validation ──────────────────────────────────────────────────────

export interface ValidationResult {
  id: string;
  severity: ValidationSeverity;
  section: BuilderSectionId;
  field?: string;
  message: string;
  suggestion?: string;
}

// ─── Recommendation ──────────────────────────────────────────────────

export interface Recommendation {
  id: string;
  type: 'technology' | 'feature' | 'integration' | 'quality';
  optionId: string;
  reason: string;
  score: number;
  section: BuilderSectionId;
}

// ─── Blueprint ───────────────────────────────────────────────────────

export interface Blueprint {
  id: string;
  createdAt: string;
  updatedAt: string;
  status: 'draft' | 'complete';
  basics: ProjectBasics;
  technology: TechnologySelection;
  features: FeatureSelection;
  integrations: IntegrationSelection;
  quality: QualityConfig;
  activeSection: BuilderSectionId;
}

// ─── Helpers ─────────────────────────────────────────────────────────

export function createEmptyBlueprint(id?: string): Blueprint {
  return {
    id: id ?? crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    status: 'draft',
    basics: {
      name: '',
      description: '',
      domainNotes: '',
      category: '',
      industry: '',
      projectType: null,
      targetPlatforms: [],
      targetAudience: '',
      businessModel: null,
    },
    technology: {
      frontend: [],
      backend: [],
      mobile: [],
      desktop: [],
      database: [],
      storage: [],
      orm: [],
      authentication: [],
      hosting: [],
      cdn: [],
      cache: [],
      queue: [],
      search: [],
      monitoring: [],
    },
    features: { selected: [] },
    integrations: { selected: [] },
    quality: {
      security: [],
      performance: [],
      seo: [],
      accessibility: [],
      testing: [],
      monitoring: [],
      deployment: [],
    },
    activeSection: BuilderSectionId.ProjectBasics,
  };
}

const VALID_SECTIONS = new Set<string>(Object.values(BuilderSectionId));
const VALID_PROJECT_TYPES = new Set<string>(Object.values(ProjectType));
const VALID_BUSINESS_MODELS = new Set<string>(Object.values(BusinessModel));

function toStringArray(val: unknown): string[] {
  return Array.isArray(val) ? val.filter((v): v is string => typeof v === 'string') : [];
}

/** Hydrate partial or legacy blueprint data onto a full valid Blueprint shape. */
export function normalizeBlueprint(raw: unknown): Blueprint | null {
  if (!raw || typeof raw !== 'object') return null;
  const data = raw as Record<string, unknown>;
  const rawBasics = data.basics;
  if (!rawBasics || typeof rawBasics !== 'object') return null;

  const base = createEmptyBlueprint(
    typeof data.id === 'string' && data.id.trim() ? data.id : undefined,
  );
  const b = rawBasics as Record<string, unknown>;
  const rawTech = (
    data.technology && typeof data.technology === 'object' ? data.technology : {}
  ) as Record<string, unknown>;
  const rawFeatures = (
    data.features && typeof data.features === 'object' ? data.features : {}
  ) as Record<string, unknown>;
  const rawIntegrations = (
    data.integrations && typeof data.integrations === 'object' ? data.integrations : {}
  ) as Record<string, unknown>;
  const rawQuality = (
    data.quality && typeof data.quality === 'object' ? data.quality : {}
  ) as Record<string, unknown>;

  const technology = { ...base.technology };
  for (const key of Object.keys(base.technology) as (keyof TechnologySelection)[]) {
    technology[key] = toStringArray(rawTech[key]);
  }

  const quality = { ...base.quality };
  for (const key of Object.keys(base.quality) as (keyof QualityConfig)[]) {
    quality[key] = toStringArray(rawQuality[key]);
  }

  return {
    id: base.id,
    createdAt: typeof data.createdAt === 'string' ? data.createdAt : base.createdAt,
    updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : base.updatedAt,
    status: data.status === 'complete' ? 'complete' : 'draft',
    activeSection:
      typeof data.activeSection === 'string' && VALID_SECTIONS.has(data.activeSection)
        ? (data.activeSection as BuilderSectionId)
        : BuilderSectionId.ProjectBasics,
    basics: {
      name: typeof b.name === 'string' ? b.name : '',
      description: typeof b.description === 'string' ? b.description : '',
      domainNotes: typeof b.domainNotes === 'string' ? b.domainNotes : '',
      category: typeof b.category === 'string' ? b.category : '',
      industry: typeof b.industry === 'string' ? b.industry : '',
      projectType:
        typeof b.projectType === 'string' && VALID_PROJECT_TYPES.has(b.projectType)
          ? (b.projectType as ProjectType)
          : null,
      targetPlatforms: toStringArray(b.targetPlatforms).filter((p): p is ProjectType =>
        VALID_PROJECT_TYPES.has(p),
      ),
      targetAudience: typeof b.targetAudience === 'string' ? b.targetAudience : '',
      businessModel:
        typeof b.businessModel === 'string' && VALID_BUSINESS_MODELS.has(b.businessModel)
          ? (b.businessModel as BusinessModel)
          : null,
    },
    technology,
    features: { selected: toStringArray(rawFeatures.selected) },
    integrations: { selected: toStringArray(rawIntegrations.selected) },
    quality,
  };
}

export const BUILDER_SECTIONS: BuilderSection[] = [
  {
    id: BuilderSectionId.ProjectBasics,
    label: 'Project Basics',
    icon: '📋',
    description: 'Define your project identity, type, and target audience.',
    requiredFields: ['name', 'projectType'],
  },
  {
    id: BuilderSectionId.Platforms,
    label: 'Platforms',
    icon: '🖥️',
    description: 'Choose target platforms for your project.',
    requiredFields: ['targetPlatforms'],
  },
  {
    id: BuilderSectionId.Technology,
    label: 'Technology',
    icon: '⚙️',
    description: 'Select your technology stack.',
    requiredFields: [],
  },
  {
    id: BuilderSectionId.Features,
    label: 'Features',
    icon: '✨',
    description: 'Pick the features your project needs.',
    requiredFields: [],
  },
  {
    id: BuilderSectionId.Integrations,
    label: 'Integrations',
    icon: '🔗',
    description: 'Connect third-party services and APIs.',
    requiredFields: [],
  },
  {
    id: BuilderSectionId.Quality,
    label: 'Quality',
    icon: '🛡️',
    description: 'Configure security, performance, SEO, and testing.',
    requiredFields: [],
  },
];
