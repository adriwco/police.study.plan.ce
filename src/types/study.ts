export type BlockId = 'base' | 'basicas' | 'juridico' | 'especificas' | 'final';

export type BlockFilter = BlockId | 'all';

export type CareerId = 'todas' | 'nucleo' | 'pcce' | 'ppce' | 'pmce' | 'gm';

export interface CareerConfig {
  id: CareerId;
  shortLabel: string;
  label: string;
  subtitle: string;
  eyebrow: string;
  description: string;
  moduleIds: string[];
  weightOverrides?: Record<string, string>;
}

export interface ModuleMeta {
  block: BlockId;
  blockLabel: string;
  weight: string;
  core?: boolean;
  careerTags?: string[];
}

export interface RawLesson {
  id: string;
  titulo: string;
  arquivo: string | null;
}

export interface RawModule {
  id: string;
  titulo: string;
  descricao: string;
  pasta?: string;
  aulas: RawLesson[];
}

export interface RawTrilha {
  modulos: RawModule[];
}

export interface StudyModule extends RawModule {
  meta: ModuleMeta;
}

export interface Lesson extends RawLesson {
  ordemNoModulo: number;
  modulo: StudyModule;
}

export interface Catalog {
  modulos: StudyModule[];
  lista: Lesson[];
}

export type RevisionCycleKey = 'r1' | 'r7' | 'r30';

export type QuestionResult = 'hit' | 'miss';

export type ErrorCode = 'E1' | 'E2' | 'E3' | 'E4' | 'E5' | 'E6';

export type SimuladoFormat = 'mc' | 'ce';

export interface SimuladoQuestion {
  id: string;
  moduloId: string;
  banca: string;
  formato: SimuladoFormat;
  enunciado: string;
  alternativas: string[];
  correta: number;
  comentario: string;
}

export interface SimuladoAttempt {
  id: string;
  date: string;
  career: CareerId;
  total: number;
  hits: number;
  pct: number;
  elapsedSeconds: number;
}

export type CompletedMap = Record<string, string>;
export type StudyDaysMap = Record<string, boolean>;
export type RevisionMap = Record<string, Partial<Record<RevisionCycleKey, string>>>;
export type FavoriteMap = Record<string, boolean>;
export type QuestionMap = Record<string, QuestionResult>;
export type ErrorTagMap = Record<string, ErrorCode>;
export type NoteMap = Record<string, string>;
export type OpenModulesMap = Record<string, boolean>;

export interface RevisionEntry {
  aula: Lesson;
  cycleKey: RevisionCycleKey;
  cycleLabel: string;
  targetDate: string;
  completedDate: string;
  reinforced?: boolean;
}

export interface StreakDay {
  date: string;
  active: boolean;
  isToday: boolean;
}

export interface StreakSummary {
  streak: number;
  totalDays: number;
  last28: StreakDay[];
}

export interface BackupPayload {
  version: number;
  exportedAt: string;
  feitas: CompletedMap;
  dias: StudyDaysMap;
  revisoes: RevisionMap;
  favoritos: FavoriteMap;
  questoes: QuestionMap;
  erros?: ErrorTagMap;
  simulados?: SimuladoAttempt[];
  notas: NoteMap;
}

export type Theme = 'light' | 'dark';

export type FontScale = 'sm' | 'md' | 'lg' | 'xl';

export type PomodoroMode = '25' | '50' | '5';
