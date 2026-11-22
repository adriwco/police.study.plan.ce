import { CareerConfig, CareerId } from '@/types/study';

export const DEFAULT_CAREER: CareerId = 'todas';

const CORE_MODULES = [
  '00',
  '01',
  '02',
  '03',
  '04',
  '05',
  '06',
  '07',
  '08',
  '09',
  '10',
  '11',
  '17',
  '18',
  '19',
];

export const CAREERS: CareerConfig[] = [
  {
    id: 'todas',
    shortLabel: 'Todas',
    label: 'Todas as Carreiras',
    subtitle: 'Segurança Pública CE',
    eyebrow: 'SEGURANÇA PÚBLICA CE · TRILHA MULTICARREIRAS',
    description:
      'Formação progressiva do zero absoluto reunindo o núcleo comum policial e os módulos específicos de PCCE, Polícia Penal, PMCE e Guardas Municipais.',
    moduleIds: [
      '00',
      '01',
      '02',
      '03',
      '04',
      '05',
      '06',
      '07',
      '08',
      '09',
      '10',
      '11',
      '12',
      '13',
      '14',
      '15',
      '16',
      '17',
      '18',
      '19',
      '20',
      '21',
      '22',
    ],
  },
  {
    id: 'nucleo',
    shortLabel: 'Núcleo Comum',
    label: 'Núcleo Comum Policial',
    subtitle: 'Base ~80% dos Editais',
    eyebrow: 'NÚCLEO COMUM POLICIAL · BASE PARA TODAS AS FORÇAS',
    description:
      'Disciplinas que se repetem em quase todo concurso policial (PCCE, PPCE, PMCE, Guardas, PF e PRF). Construa esta base primeiro e adapte apenas as específicas quando o edital abrir.',
    moduleIds: CORE_MODULES,
  },
  {
    id: 'pcce',
    shortLabel: 'PCCE',
    label: 'Polícia Civil CE',
    subtitle: 'Oficial Investigador · CEV/UECE',
    eyebrow: 'POLÍCIA CIVIL DO CEARÁ · OFICIAL INVESTIGADOR',
    description:
      'Matriz completa baseada no Edital nº 1/2025 (CEV/UECE): Básicas (30q), Bloco Jurídico com Legislação Estadual (50q), Específicas (20q), Discursiva e TAF.',
    moduleIds: [
      '00',
      '01',
      '02',
      '03',
      '04',
      '05',
      '06',
      '07',
      '08',
      '09',
      '10',
      '11',
      '12',
      '13',
      '14',
      '15',
      '16',
      '17',
      '18',
    ],
    weightOverrides: {
      '03': '10 questões',
      '04': '10 questões',
      '05': '10 questões',
      '06': '8 questões',
      '07': '8 questões',
      '08': '8 questões · Penal',
      '09': '8 questões · Penal',
      '10': '8 questões',
      '11': '8 questões',
      '12': '10 questões · Desempate',
      '13': '5 questões',
      '14': '5 questões',
      '15': '5 questões',
      '16': '5 questões',
    },
  },
  {
    id: 'ppce',
    shortLabel: 'Polícia Penal',
    label: 'Polícia Penal CE',
    subtitle: 'Sistema Penitenciário · LEP',
    eyebrow: 'POLÍCIA PENAL DO CEARÁ · NÚCLEO + DIREITOS HUMANOS + LEP',
    description:
      'Aproveita integralmente o núcleo comum policial somado a Direitos Humanos, Legislação Estadual do Ceará e Lei de Execução Penal (Lei 7.210/1984).',
    moduleIds: [...CORE_MODULES, '12', '20'],
    weightOverrides: {
      '12': 'Legislação CE · Servidores',
      '19': 'Alta incidência · PPCE',
      '20': 'Coração da PPCE · LEP',
    },
  },
  {
    id: 'pmce',
    shortLabel: 'PMCE',
    label: 'Polícia Militar CE',
    subtitle: 'Soldado / Oficial · Leg. Militar',
    eyebrow: 'POLÍCIA MILITAR DO CEARÁ · NÚCLEO + DIREITO MILITAR',
    description:
      'Reúne a base comum policial com Direitos Humanos, Constituição do Ceará, Direito Penal e Processual Militar, Estatuto dos Militares (Lei 13.729/06) e Código Disciplinar (Lei 13.407/03).',
    moduleIds: [...CORE_MODULES, '12', '21'],
    weightOverrides: {
      '12': 'Constituição do Ceará',
      '19': 'Alta incidência · PMCE',
      '21': 'CPM · CPPM · Leis CE',
    },
  },
  {
    id: 'gm',
    shortLabel: 'Guarda Municipal',
    label: 'Guarda Municipal CE',
    subtitle: 'GMF / Municípios · Lei 13.022 + CTB',
    eyebrow: 'GUARDAS MUNICIPAIS DO CEARÁ · ESTATUTO + TRÂNSITO',
    description:
      'Combina o núcleo comum policial e Direitos Humanos com o Estatuto Geral das Guardas Municipais (Lei 13.022/2014) e o Código de Trânsito Brasileiro (CTB).',
    moduleIds: [...CORE_MODULES, '22'],
    weightOverrides: {
      '19': 'Alta incidência · GM',
      '22': 'Lei 13.022/14 + CTB',
    },
  },
];

export const CAREER_MAP: Record<CareerId, CareerConfig> = Object.fromEntries(
  CAREERS.map((career) => [career.id, career]),
) as Record<CareerId, CareerConfig>;

export const isCareerId = (value: unknown): value is CareerId =>
  typeof value === 'string' && value in CAREER_MAP;
