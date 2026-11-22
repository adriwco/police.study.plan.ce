import { BlockFilter, BlockId, ModuleMeta, StudyModule } from '@/types/study';

export const MODULE_META: Record<string, ModuleMeta> = {
  '00': {
    block: 'base',
    blockLabel: 'Base & Método',
    weight: 'Método obrigatório',
    core: true,
    careerTags: ['Núcleo Comum'],
  },
  '01': {
    block: 'base',
    blockLabel: 'Base & Método',
    weight: 'Base do Direito',
    core: true,
    careerTags: ['Núcleo Comum'],
  },
  '02': {
    block: 'base',
    blockLabel: 'Base & Método',
    weight: 'Base Exatas',
    core: true,
    careerTags: ['Núcleo Comum'],
  },
  '03': {
    block: 'basicas',
    blockLabel: 'Básicas',
    weight: 'Núcleo · Exatas',
    core: true,
    careerTags: ['Núcleo Comum'],
  },
  '04': {
    block: 'basicas',
    blockLabel: 'Básicas',
    weight: 'Núcleo · Alta incidência',
    core: true,
    careerTags: ['Núcleo Comum'],
  },
  '05': {
    block: 'basicas',
    blockLabel: 'Básicas',
    weight: 'Núcleo · TI Básica',
    core: true,
    careerTags: ['Núcleo Comum'],
  },
  '06': {
    block: 'juridico',
    blockLabel: 'Jurídico',
    weight: 'Núcleo · Base Jurídica',
    core: true,
    careerTags: ['Núcleo Comum'],
  },
  '07': {
    block: 'juridico',
    blockLabel: 'Jurídico',
    weight: 'Núcleo · Adm. Pública',
    core: true,
    careerTags: ['Núcleo Comum'],
  },
  '08': {
    block: 'juridico',
    blockLabel: 'Jurídico',
    weight: 'Núcleo · Penal Geral',
    core: true,
    careerTags: ['Núcleo Comum'],
  },
  '09': {
    block: 'juridico',
    blockLabel: 'Jurídico',
    weight: 'Núcleo · Penal Especial',
    core: true,
    careerTags: ['Núcleo Comum'],
  },
  '10': {
    block: 'juridico',
    blockLabel: 'Jurídico',
    weight: 'Núcleo · Processo Penal',
    core: true,
    careerTags: ['Núcleo Comum'],
  },
  '11': {
    block: 'juridico',
    blockLabel: 'Jurídico',
    weight: 'Núcleo · Leis Penais',
    core: true,
    careerTags: ['Núcleo Comum'],
  },
  '12': {
    block: 'juridico',
    blockLabel: 'Jurídico',
    weight: 'CE · PCCE / PPCE / PMCE',
    core: false,
    careerTags: ['PCCE', 'PPCE', 'PMCE'],
  },
  '13': {
    block: 'especificas',
    blockLabel: 'Específicas',
    weight: 'PCCE · 5 questões',
    core: false,
    careerTags: ['PCCE'],
  },
  '14': {
    block: 'especificas',
    blockLabel: 'Específicas',
    weight: 'PCCE · 5 questões',
    core: false,
    careerTags: ['PCCE'],
  },
  '15': {
    block: 'especificas',
    blockLabel: 'Específicas',
    weight: 'PCCE / PF · Regime reduzido',
    core: false,
    careerTags: ['PCCE'],
  },
  '16': {
    block: 'especificas',
    blockLabel: 'Específicas',
    weight: 'PCCE / PF · Regime reduzido',
    core: false,
    careerTags: ['PCCE'],
  },
  '17': {
    block: 'final',
    blockLabel: 'Redação & Reta Final',
    weight: 'Discursiva · Geral',
    core: true,
    careerTags: ['Núcleo Comum'],
  },
  '18': {
    block: 'final',
    blockLabel: 'Redação & Reta Final',
    weight: 'Simulados & TAF',
    core: true,
    careerTags: ['Núcleo Comum'],
  },
  '19': {
    block: 'juridico',
    blockLabel: 'Jurídico',
    weight: 'Núcleo · PM / PP / GM / PF',
    core: true,
    careerTags: ['Núcleo Comum', 'PPCE', 'PMCE', 'GM'],
  },
  '20': {
    block: 'especificas',
    blockLabel: 'Específicas',
    weight: 'PPCE · Lei 7.210/84',
    core: false,
    careerTags: ['PPCE'],
  },
  '21': {
    block: 'especificas',
    blockLabel: 'Específicas',
    weight: 'PMCE · CPM / Estatuto CE',
    core: false,
    careerTags: ['PMCE'],
  },
  '22': {
    block: 'especificas',
    blockLabel: 'Específicas',
    weight: 'GM · Lei 13.022 + CTB',
    core: false,
    careerTags: ['GM'],
  },
};

export const DEFAULT_MODULE_META: ModuleMeta = {
  block: 'base',
  blockLabel: 'Base',
  weight: 'Curso',
  core: false,
  careerTags: [],
};

export const BLOCK_METRICS: { id: BlockId; name: string }[] = [
  { id: 'juridico', name: 'Jurídico' },
  { id: 'basicas', name: 'Básicas' },
  { id: 'especificas', name: 'Específicas' },
  { id: 'base', name: 'Base & Método' },
];

const padCount = (count: number) => String(count).padStart(2, '0');

export const buildHomeBlockTabs = (
  modulos: StudyModule[],
): { id: BlockFilter; label: string }[] => {
  const count = (block: BlockId) =>
    modulos.filter((modulo) => modulo.meta.block === block).length;
  const tabs: { id: BlockFilter; label: string }[] = [
    { id: 'all', label: `Todos (${padCount(modulos.length)})` },
    { id: 'base', label: `Base (${padCount(count('base'))})` },
    { id: 'basicas', label: `Básicas (${padCount(count('basicas'))})` },
    { id: 'juridico', label: `Jurídico (${padCount(count('juridico'))})` },
  ];
  if (count('especificas') > 0) {
    tabs.push({
      id: 'especificas',
      label: `Específicas (${padCount(count('especificas'))})`,
    });
  }
  if (count('final') > 0) {
    tabs.push({
      id: 'final',
      label: `Discursiva & TAF (${padCount(count('final'))})`,
    });
  }
  return tabs;
};

export const buildEditalBlockTabs = (
  modulos: StudyModule[],
): { id: BlockFilter; label: string }[] => {
  const hasBlock = (block: BlockId) =>
    modulos.some((modulo) => modulo.meta.block === block);
  const tabs: { id: BlockFilter; label: string }[] = [
    { id: 'all', label: 'Todos' },
    { id: 'juridico', label: 'Jurídico' },
    { id: 'basicas', label: 'Básicas' },
  ];
  if (hasBlock('especificas')) {
    tabs.push({ id: 'especificas', label: 'Específicas' });
  }
  if (hasBlock('base')) {
    tabs.push({ id: 'base', label: 'Base (0–2)' });
  }
  if (hasBlock('final')) {
    tabs.push({ id: 'final', label: 'Redação & TAF' });
  }
  return tabs;
};
