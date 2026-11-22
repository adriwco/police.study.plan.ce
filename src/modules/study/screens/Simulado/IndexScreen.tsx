import { useEffect, useMemo, useState } from 'react';

import { Link } from 'react-router-dom';

import { CAREER_MAP } from '@/constants/careers';
import { ROUTES } from '@/constants/navigation';
import { usePreferences } from '@/contexts/PreferencesContext';
import { useStudy } from '@/contexts/StudyContext';
import { SIMULADO_BANK } from '@/data/simuladoBank';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import CareerSelector from '@/modules/study/components/CareerSelector/CareerSelector';
import ProgressTrack from '@/modules/study/components/ProgressTrack/ProgressTrack';
import SectionBar from '@/modules/study/components/SectionBar/SectionBar';
import { catalog, filterCatalogByCareer } from '@/service/catalogService';
import { CareerId, SimuladoFormat, SimuladoQuestion } from '@/types/study';
import { formatBrDate, formatSeconds, padIndex, todayIso } from '@/utils/dateUtils';
import { percentOf } from '@/utils/studyMetrics';

type FormatFilter = 'all' | SimuladoFormat;
type Phase = 'setup' | 'running' | 'result';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];
const COUNT_OPTIONS = [5, 10, 20, 0] as const;

const SimuladoScreen = () => {
  const { career, setCareer } = usePreferences();
  const { simulados, saveSimuladoAttempt } = useStudy();
  const activeCareer = CAREER_MAP[career];
  const activeCatalog = filterCatalogByCareer(career);

  useDocumentTitle(`Modo Simulado · ${activeCareer.label} — Questões Estilo Banca`);

  const [phase, setPhase] = useState<Phase>('setup');
  const [moduleFilter, setModuleFilter] = useState<string>('all');
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('all');
  const [countOption, setCountOption] = useState<number>(10);
  const [questions, setQuestions] = useState<SimuladoQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const careerModuleIds = useMemo(
    () => new Set(activeCatalog.modulos.map((modulo) => modulo.id)),
    [activeCatalog.modulos],
  );

  const availableQuestions = useMemo(
    () =>
      SIMULADO_BANK.filter((item) => {
        if (!careerModuleIds.has(item.moduloId)) return false;
        if (moduleFilter !== 'all' && item.moduloId !== moduleFilter) return false;
        if (formatFilter !== 'all' && item.formato !== formatFilter) return false;
        return true;
      }),
    [careerModuleIds, formatFilter, moduleFilter],
  );

  const modulesWithQuestions = useMemo(() => {
    const ids = new Set(
      SIMULADO_BANK.filter((item) => careerModuleIds.has(item.moduloId)).map(
        (item) => item.moduloId,
      ),
    );
    return activeCatalog.modulos.filter((modulo) => ids.has(modulo.id));
  }, [activeCatalog.modulos, careerModuleIds]);

  useEffect(() => {
    if (phase !== 'running') return undefined;
    const timer = window.setInterval(() => {
      setElapsedSeconds((previous) => previous + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  const handleCareerChange = (next: CareerId) => {
    setCareer(next);
    setModuleFilter('all');
  };

  const startExam = () => {
    if (availableQuestions.length === 0) return;
    const limit =
      countOption === 0
        ? availableQuestions.length
        : Math.min(countOption, availableQuestions.length);
    setQuestions(availableQuestions.slice(0, limit));
    setAnswers({});
    setCurrentIndex(0);
    setElapsedSeconds(0);
    setPhase('running');
  };

  const finishExam = () => {
    const hits = questions.filter((q) => answers[q.id] === q.correta).length;
    const total = questions.length;
    const pct = percentOf(hits, total);
    saveSimuladoAttempt({
      id: `sim-${Date.now()}`,
      date: todayIso(),
      career,
      total,
      hits,
      pct,
      elapsedSeconds,
    });
    setPhase('result');
  };

  const moduleLookup = useMemo(
    () => Object.fromEntries(catalog.modulos.map((modulo) => [modulo.id, modulo])),
    [],
  );

  const resultStats = useMemo(() => {
    if (phase !== 'result') return null;
    const hits = questions.filter((q) => answers[q.id] === q.correta).length;
    const answered = questions.filter((q) => answers[q.id] !== undefined).length;
    const pct = percentOf(hits, questions.length);
    const byModule = new Map<string, { hits: number; total: number }>();
    questions.forEach((q) => {
      const current = byModule.get(q.moduloId) ?? { hits: 0, total: 0 };
      current.total++;
      if (answers[q.id] === q.correta) current.hits++;
      byModule.set(q.moduloId, current);
    });
    const breakdown = Array.from(byModule.entries()).map(([moduloId, stats]) => ({
      modulo: moduleLookup[moduloId],
      ...stats,
      pct: percentOf(stats.hits, stats.total),
    }));
    return { hits, answered, total: questions.length, pct, breakdown };
  }, [answers, moduleLookup, phase, questions]);

  const currentQuestion = questions[currentIndex];
  const answeredCount = questions.filter((q) => answers[q.id] !== undefined).length;

  return (
    <div className="page-container">
      <SectionBar
        className="mt-0"
        kicker={`TREINO DE BANCA · ${activeCareer.label.toUpperCase()}`}
        title="Simulado Cronometrado (FGV · Cebraspe · CEV/UECE · IDECAN)"
      >
        {phase !== 'setup' ? (
          <button type="button" className="btn sm" onClick={() => setPhase('setup')}>
            ← Novo simulado
          </button>
        ) : (
          <Link to={ROUTES.revisions} className="btn sm">
            Caderno de erros →
          </Link>
        )}
      </SectionBar>

      {phase === 'setup' ? (
        <div className="simulado-setup-grid">
          <section className="module-cell justify-start gap-4">
            <div className="module-cell-top">
              <span className="module-index">01 / CONFIGURAR SIMULADO</span>
              <span className="module-weight-tag">
                {availableQuestions.length} DISPONÍVEIS
              </span>
            </div>

            <CareerSelector value={career} onChange={handleCareerChange} />

            <div className="simulado-control-row">
              <label htmlFor="simulado-module-select" className="career-selector-label">
                DISCIPLINA
              </label>
              <select
                id="simulado-module-select"
                className="sidebar-filter-input max-w-[340px]"
                value={moduleFilter}
                onChange={(event) => setModuleFilter(event.target.value)}
              >
                <option value="all">Todas da trilha ({activeCareer.shortLabel})</option>
                {modulesWithQuestions.map((modulo) => (
                  <option key={modulo.id} value={modulo.id}>
                    Mód. {modulo.id} · {modulo.titulo}
                  </option>
                ))}
              </select>
            </div>

            <div className="simulado-control-row">
              <span className="career-selector-label">FORMATO</span>
              <div className="career-selector-pills" role="group" aria-label="Formato">
                {(
                  [
                    { id: 'all', label: 'Misto' },
                    { id: 'mc', label: 'Múltipla Escolha' },
                    { id: 'ce', label: 'Certo / Errado' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`tab-btn ${formatFilter === item.id ? 'active' : ''}`}
                    aria-pressed={formatFilter === item.id}
                    onClick={() => setFormatFilter(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="simulado-control-row">
              <span className="career-selector-label">QUANTIDADE</span>
              <div className="career-selector-pills" role="group" aria-label="Quantidade">
                {COUNT_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={`tab-btn ${countOption === option ? 'active' : ''}`}
                    aria-pressed={countOption === option}
                    onClick={() => setCountOption(option)}
                  >
                    {option === 0 ? `Todas (${availableQuestions.length})` : `${option}q`}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                className="btn primary"
                disabled={availableQuestions.length === 0}
                onClick={startExam}
              >
                Iniciar simulado →
              </button>
              <span className="font-mono text-[0.72rem] text-ink-muted">
                Sem consulta · Gabarito comentado e diagnóstico por disciplina ao final
              </span>
            </div>
          </section>

          <section className="module-cell justify-start">
            <div className="module-cell-top">
              <span className="module-index">02 / HISTÓRICO RECENTE</span>
              <span className="module-weight-tag">{simulados.length} REALIZADOS</span>
            </div>
            {simulados.length ? (
              <div className="rev-list-mini">
                {simulados.slice(0, 6).map((attempt) => (
                  <div key={attempt.id} className="simulado-history-row">
                    <div>
                      <strong className="text-[0.84rem]">
                        {attempt.hits}/{attempt.total} acertos ({attempt.pct}%)
                      </strong>
                      <div className="font-mono text-[0.68rem] text-ink-muted">
                        {CAREER_MAP[attempt.career]?.shortLabel ?? attempt.career} ·{' '}
                        {formatBrDate(attempt.date)} ·{' '}
                        {formatSeconds(attempt.elapsedSeconds)}
                      </div>
                    </div>
                    <span
                      className={`simulado-pct-badge ${
                        attempt.pct >= 75 ? 'good' : attempt.pct >= 60 ? 'mid' : 'low'
                      }`}
                    >
                      {attempt.pct}%
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="m-0 text-[0.84rem] text-ink-muted">
                Nenhum simulado concluído ainda. Seus resultados ficam salvos localmente
                para acompanhar sua evolução.
              </p>
            )}
          </section>
        </div>
      ) : null}

      {phase === 'running' && currentQuestion ? (
        <section className="simulado-exam-card" aria-label="Questão do simulado">
          <div className="simulado-exam-head">
            <div className="flex flex-wrap items-center gap-2">
              <span className="module-index">
                QUESTÃO {padIndex(currentIndex + 1)} DE {padIndex(questions.length)}
              </span>
              <span className="module-weight-tag">{currentQuestion.banca}</span>
              <span className="meta-pill">
                MÓD. {currentQuestion.moduloId} ·{' '}
                {moduleLookup[currentQuestion.moduloId]?.titulo}
              </span>
            </div>
            <div className="font-mono text-[0.78rem] tabular-nums">
              TEMPO {formatSeconds(elapsedSeconds)} · {answeredCount}/{questions.length}{' '}
              RESPONDIDAS
            </div>
          </div>

          <ProgressTrack pct={percentOf(answeredCount, questions.length)} accent />

          <p className="simulado-question-text">{currentQuestion.enunciado}</p>

          <div
            className="simulado-options"
            role="radiogroup"
            aria-label="Alternativas da questão"
          >
            {currentQuestion.alternativas.map((alt, index) => {
              const selected = answers[currentQuestion.id] === index;
              const prefix =
                currentQuestion.formato === 'ce'
                  ? index === 0
                    ? 'C'
                    : 'E'
                  : LETTERS[index];
              return (
                <button
                  key={alt}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  className={`simulado-option-btn ${selected ? 'selected' : ''}`}
                  onClick={() =>
                    setAnswers((previous) => ({
                      ...previous,
                      [currentQuestion.id]: index,
                    }))
                  }
                >
                  <span className="simulado-option-letter">{prefix}</span>
                  <span>{alt}</span>
                </button>
              );
            })}
          </div>

          <div className="simulado-exam-foot">
            <button
              type="button"
              className="btn sm"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((idx) => Math.max(0, idx - 1))}
            >
              ← Anterior
            </button>
            <div className="flex flex-wrap gap-2">
              {currentIndex < questions.length - 1 ? (
                <button
                  type="button"
                  className="btn sm primary"
                  onClick={() =>
                    setCurrentIndex((idx) => Math.min(questions.length - 1, idx + 1))
                  }
                >
                  Próxima →
                </button>
              ) : null}
              <button
                type="button"
                className={`btn sm ${currentIndex === questions.length - 1 ? 'primary' : ''}`}
                onClick={finishExam}
              >
                Finalizar simulado
              </button>
            </div>
          </div>
        </section>
      ) : null}

      {phase === 'result' && resultStats ? (
        <div className="grid gap-6">
          <div className="simulado-setup-grid">
            <section className="module-cell justify-start">
              <div className="module-cell-top">
                <span className="module-index">RESULTADO DO SIMULADO</span>
                <span className="module-weight-tag">
                  TEMPO {formatSeconds(elapsedSeconds)}
                </span>
              </div>
              <div className="metric-big-num">{resultStats.pct}%</div>
              <p className="m-0 text-[0.86rem] text-ink-secondary">
                {resultStats.hits} de {resultStats.total} acertos ({resultStats.answered}{' '}
                respondidas). Meta de referência para zona competitiva: 72%+.
              </p>
              <div className="flex flex-wrap gap-2 pt-3">
                <button type="button" className="btn sm primary" onClick={startExam}>
                  Refazer simulado
                </button>
                <button
                  type="button"
                  className="btn sm"
                  onClick={() => setPhase('setup')}
                >
                  Trocar filtros
                </button>
              </div>
            </section>

            <section className="module-cell justify-start">
              <div className="module-cell-top">
                <span className="module-index">DIAGNÓSTICO POR DISCIPLINA</span>
                <span className="module-weight-tag">
                  {resultStats.breakdown.length} MATÉRIAS
                </span>
              </div>
              <div className="blocks-compact">
                {resultStats.breakdown.map((row) => (
                  <div key={row.modulo.id} className="block-row-line">
                    <span className="block-row-name">
                      {row.modulo.id} · {row.modulo.titulo}
                    </span>
                    <ProgressTrack pct={row.pct} accent={row.pct >= 70} />
                    <span className="block-row-val">
                      {row.hits}/{row.total} ({row.pct}%)
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section className="grid gap-3" aria-label="Gabarito comentado">
            {questions.map((q, index) => {
              const chosen = answers[q.id];
              const isCorrect = chosen === q.correta;
              const mod = moduleLookup[q.moduloId];
              const firstLessonId = mod?.aulas[0]?.id;
              return (
                <article
                  key={q.id}
                  className={`simulado-review-card ${isCorrect ? 'hit' : 'miss'}`}
                >
                  <div className="module-cell-top">
                    <span className="module-index">
                      QUESTÃO {padIndex(index + 1)} · {q.banca} · MÓD. {q.moduloId}
                    </span>
                    <span className={`simulado-pct-badge ${isCorrect ? 'good' : 'low'}`}>
                      {isCorrect
                        ? 'ACERTOU'
                        : chosen === undefined
                          ? 'EM BRANCO'
                          : 'ERROU'}
                    </span>
                  </div>
                  <p className="my-2 text-[0.92rem] font-medium">{q.enunciado}</p>
                  <div className="text-[0.82rem] text-ink-secondary">
                    <div>
                      <b>Sua resposta:</b>{' '}
                      {chosen === undefined ? 'Não respondida' : q.alternativas[chosen]}
                    </div>
                    <div>
                      <b>Gabarito:</b> {q.alternativas[q.correta]}
                    </div>
                    <p className="mb-0 mt-2">{q.comentario}</p>
                  </div>
                  {!isCorrect && firstLessonId ? (
                    <div className="pt-2">
                      <Link to={ROUTES.lesson(firstLessonId)} className="btn sm">
                        Revisar Mód. {q.moduloId} ({mod.titulo}) →
                      </Link>
                    </div>
                  ) : null}
                </article>
              );
            })}
          </section>
        </div>
      ) : null}
    </div>
  );
};

export default SimuladoScreen;
