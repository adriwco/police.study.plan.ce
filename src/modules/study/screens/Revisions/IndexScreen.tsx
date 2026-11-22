import { useState } from 'react';

import { Link } from 'react-router-dom';

import { ERROR_CODE_MAP, ERROR_CODES } from '@/constants/errorCodes';
import { ROUTES } from '@/constants/navigation';
import { useStudy } from '@/contexts/StudyContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import RevisionItem from '@/modules/study/components/RevisionItem/RevisionItem';
import SectionBar from '@/modules/study/components/SectionBar/SectionBar';
import RevisionPanel from '@/modules/study/screens/Revisions/RevisionPanel';
import { catalog } from '@/service/catalogService';
import { ErrorCode, RevisionEntry } from '@/types/study';
import { formatBrDate, padIndex } from '@/utils/dateUtils';
import {
  getMissedQuestions,
  getSpacedRevisions,
  summarizeErrorTags,
} from '@/utils/studyMetrics';

type ErrorFilter = 'all' | 'untagged' | ErrorCode;

const MAX_UPCOMING = 8;
const PANEL_GRID = 'modules-swiss-grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))]';

const RevisionsScreen = () => {
  useDocumentTitle('Fila de Retenção, Revisões (R1·R7·R30) e Caderno de Erros E1–E6');
  const [errorFilter, setErrorFilter] = useState<ErrorFilter>('all');
  const {
    feitas,
    revisoes,
    favoritos,
    questoes,
    erros,
    toggleRevision,
    setQuestionError,
  } = useStudy();
  const { lista } = catalog;
  const { due, upcoming } = getSpacedRevisions(
    lista,
    feitas,
    revisoes,
    undefined,
    questoes,
  );
  const favoriteLessons = lista.filter((aula) => favoritos[aula.id]);
  const missedQuestions = getMissedQuestions(lista, questoes);
  const errorSummary = summarizeErrorTags(missedQuestions, erros);

  const filteredMissed = missedQuestions.filter((item) => {
    const code = erros[`${item.aula.id}#${item.qNum}`];
    if (errorFilter === 'all') return true;
    if (errorFilter === 'untagged') return !code;
    return code === errorFilter;
  });

  const renderRevision = (
    item: RevisionEntry,
    label: string,
    actionLabel: string,
    primary: boolean,
  ) => (
    <RevisionItem
      key={`${item.aula.id}-${item.cycleKey}`}
      to={ROUTES.lesson(item.aula.id)}
      title={`${item.aula.id} · ${item.aula.titulo}`}
      action={
        <button
          type="button"
          className={`btn sm ${primary ? 'primary' : ''}`}
          onClick={() => toggleRevision(item.aula.id, item.cycleKey)}
        >
          {actionLabel}
        </button>
      }
    >
      <span className={`rev-cycle-tag ${item.reinforced ? 'warn' : ''}`}>
        CICLO {item.cycleLabel}
      </span>
      <span>
        {label}: {formatBrDate(item.targetDate)}
      </span>
    </RevisionItem>
  );

  return (
    <div className="page-container">
      <SectionBar
        className="mt-0"
        kicker="REPETIÇÃO ESPAÇADA · CURVA DE RETENÇÃO"
        title="Agenda de Revisões (R1 · R7 · R30) e Caderno de Erros"
      >
        <Link to={ROUTES.edital} className="btn sm">
          Abrir matriz do edital →
        </Link>
      </SectionBar>

      <div className={`${PANEL_GRID} mb-6`}>
        <RevisionPanel
          index="01 / PENDENTES HOJE"
          tag={`${due.length} ITENS`}
          emptyMessage="Nenhuma revisão pendente para hoje."
        >
          {due.map((item) => renderRevision(item, 'VENCIMENTO', 'Concluir', true))}
        </RevisionPanel>
        <RevisionPanel
          index="02 / PRÓXIMOS AGENDAMENTOS"
          tag={`${upcoming.length} ITENS`}
          emptyMessage="Ao concluir aulas, os ciclos R1 (24h), R7 (7d) e R30 (30d) são programados automaticamente."
        >
          {upcoming
            .slice(0, MAX_UPCOMING)
            .map((item) => renderRevision(item, 'DATA', 'Antecipar', false))}
        </RevisionPanel>
      </div>

      <div className={PANEL_GRID}>
        <section className="module-cell justify-start">
          <div className="module-cell-top">
            <span className="module-index">03 / CADERNO DE ERROS (E1–E6)</span>
            <span className="module-weight-tag">
              {filteredMissed.length}/{missedQuestions.length} QUESTÕES
            </span>
          </div>

          {missedQuestions.length > 0 ? (
            <>
              {errorSummary.topCode ? (
                <div className="error-pattern-banner">
                  <b>
                    Padrão dominante: {errorSummary.topCode} ·{' '}
                    {ERROR_CODE_MAP[errorSummary.topCode].shortLabel}
                  </b>
                  <span>{ERROR_CODE_MAP[errorSummary.topCode].remedy}</span>
                </div>
              ) : null}

              <div
                className="error-filter-bar"
                role="group"
                aria-label="Filtrar erros por classificação E1–E6"
              >
                <button
                  type="button"
                  className={`error-tag-chip ${errorFilter === 'all' ? 'active' : ''}`}
                  aria-pressed={errorFilter === 'all'}
                  onClick={() => setErrorFilter('all')}
                >
                  Todos ({missedQuestions.length})
                </button>
                {errorSummary.untagged > 0 ? (
                  <button
                    type="button"
                    className={`error-tag-chip ${errorFilter === 'untagged' ? 'active' : ''}`}
                    aria-pressed={errorFilter === 'untagged'}
                    onClick={() => setErrorFilter('untagged')}
                  >
                    Sem tag ({errorSummary.untagged})
                  </button>
                ) : null}
                {ERROR_CODES.map((entry) => {
                  const count = errorSummary.counts[entry.code];
                  if (count === 0 && errorFilter !== entry.code) return null;
                  return (
                    <button
                      key={entry.code}
                      type="button"
                      className={`error-tag-chip ${errorFilter === entry.code ? 'active' : ''}`}
                      aria-pressed={errorFilter === entry.code}
                      title={`${entry.label} — ${entry.remedy}`}
                      onClick={() => setErrorFilter(entry.code)}
                    >
                      {entry.code} ({count})
                    </button>
                  );
                })}
              </div>
            </>
          ) : null}

          <div className="rev-list-mini">
            {filteredMissed.length ? (
              filteredMissed.map((item) => {
                const currentCode = erros[`${item.aula.id}#${item.qNum}`];
                return (
                  <div key={`${item.aula.id}-${item.qNum}`} className="error-item-card">
                    <RevisionItem
                      to={ROUTES.lesson(item.aula.id)}
                      title={`Questão ${padIndex(item.qNum)} · ${item.aula.titulo}`}
                      action={
                        <Link to={ROUTES.lesson(item.aula.id)} className="btn sm">
                          Refazer →
                        </Link>
                      }
                    >
                      <span>
                        MÓD. {item.aula.modulo.id} · {item.aula.modulo.titulo}
                      </span>
                      {currentCode ? (
                        <span className="rev-cycle-tag">
                          {currentCode} · {ERROR_CODE_MAP[currentCode].shortLabel}
                        </span>
                      ) : null}
                    </RevisionItem>
                    <div
                      className="error-inline-tags"
                      role="group"
                      aria-label={`Etiqueta da questão ${padIndex(item.qNum)} de ${item.aula.id}`}
                    >
                      {ERROR_CODES.map((entry) => (
                        <button
                          key={entry.code}
                          type="button"
                          className={`error-tag-chip sm ${currentCode === entry.code ? 'active' : ''}`}
                          aria-pressed={currentCode === entry.code}
                          title={`${entry.label} — ${entry.remedy}`}
                          onClick={() =>
                            setQuestionError(
                              item.aula.id,
                              item.qNum,
                              currentCode === entry.code ? null : entry.code,
                            )
                          }
                        >
                          {entry.code}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="m-0 text-[0.84rem] text-ink-muted">
                {missedQuestions.length
                  ? 'Nenhuma questão com esta classificação.'
                  : 'Questões marcadas como "Revisar depois" durante as aulas aparecem aqui para classificação E1–E6.'}
              </p>
            )}
          </div>
        </section>

        <RevisionPanel
          index="04 / AULAS MARCADAS (★)"
          tag={`${favoriteLessons.length} AULAS`}
          emptyMessage='Use "☆ Marcar" no topo de uma aula para fixá-la neste quadro.'
        >
          {favoriteLessons.map((aula) => (
            <RevisionItem
              key={aula.id}
              to={ROUTES.lesson(aula.id)}
              title={`${aula.id} · ${aula.titulo}`}
              action={
                <Link to={ROUTES.lesson(aula.id)} className="btn sm">
                  Abrir →
                </Link>
              }
            >
              <span>
                MÓD. {aula.modulo.id} · {aula.modulo.titulo}
              </span>
            </RevisionItem>
          ))}
        </RevisionPanel>
      </div>
    </div>
  );
};

export default RevisionsScreen;
