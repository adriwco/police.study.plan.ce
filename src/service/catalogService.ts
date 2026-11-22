import { CAREER_MAP } from '@/constants/careers';
import { DEFAULT_MODULE_META, MODULE_META } from '@/constants/moduleMeta';
import { CareerId, Catalog, Lesson, RawTrilha, StudyModule } from '@/types/study';

import trilhaJson from '../../aulas/trilha.json';

export const buildCatalog = (raw: RawTrilha): Catalog => {
  const modulos = raw.modulos.map((modulo) => ({
    ...modulo,
    meta: MODULE_META[modulo.id] ?? DEFAULT_MODULE_META,
  }));
  const lista: Lesson[] = modulos.flatMap((modulo) =>
    modulo.aulas.map((aula, index) => ({ ...aula, ordemNoModulo: index + 1, modulo })),
  );
  return { modulos, lista };
};

export const catalog = buildCatalog(trilhaJson as RawTrilha);

export const getModuleWeight = (modulo: StudyModule, career: CareerId) =>
  CAREER_MAP[career]?.weightOverrides?.[modulo.id] ?? modulo.meta.weight;

export const filterCatalogByCareer = (
  career: CareerId,
  source: Catalog = catalog,
): Catalog => {
  const config = CAREER_MAP[career];
  if (!config || career === 'todas') return source;
  const allowed = new Set(config.moduleIds);
  const modulos = source.modulos.filter((modulo) => allowed.has(modulo.id));
  const lista = source.lista.filter((aula) => allowed.has(aula.modulo.id));
  return { modulos, lista };
};

export const findLessonIndex = (lessonId: string, lista: Lesson[] = catalog.lista) =>
  lista.findIndex((aula) => aula.id === lessonId);

export const findLesson = (lessonId: string, lista: Lesson[] = catalog.lista) =>
  lista.find((aula) => aula.id === lessonId);

export const findNeighbourLessons = (
  lessonId: string,
  lista: Lesson[] = catalog.lista,
) => {
  const index = findLessonIndex(lessonId, lista);
  if (index < 0) return { previous: undefined, next: undefined };
  return {
    previous: lista
      .slice(0, index)
      .reverse()
      .find((aula) => aula.arquivo),
    next: lista.slice(index + 1).find((aula) => aula.arquivo),
  };
};
