import { ERROR_CODES } from '@/constants/errorCodes';
import { ErrorCode, QuestionResult } from '@/types/study';
import { padIndex } from '@/utils/dateUtils';

interface QuizEvalBarProps {
  qNum: number;
  status?: QuestionResult;
  errorCode?: ErrorCode;
  onEvaluate: (result: QuestionResult) => void;
  onSelectError: (code: ErrorCode | null) => void;
}

export const QuizEvalBar = ({
  qNum,
  status,
  errorCode,
  onEvaluate,
  onSelectError,
}: QuizEvalBarProps) => (
  <>
    <div className="quiz-eval-main">
      <span>QUESTÃO {padIndex(qNum)} — AUTOAVALIAÇÃO</span>
      <div className="quiz-eval-btns">
        <button
          type="button"
          className={`quiz-eval-btn hit ${status === 'hit' ? 'active' : ''}`}
          aria-pressed={status === 'hit'}
          onClick={() => onEvaluate('hit')}
        >
          Acertei
        </button>
        <button
          type="button"
          className={`quiz-eval-btn miss ${status === 'miss' ? 'active' : ''}`}
          aria-pressed={status === 'miss'}
          onClick={() => onEvaluate('miss')}
        >
          Revisar depois
        </button>
      </div>
    </div>
    {status === 'miss' ? (
      <div
        className="quiz-error-tags"
        role="group"
        aria-label={`Classificar erro da questão ${padIndex(qNum)}`}
      >
        <span className="quiz-error-label">CLASSIFICAR ERRO:</span>
        {ERROR_CODES.map((entry) => (
          <button
            key={entry.code}
            type="button"
            className={`error-tag-chip ${errorCode === entry.code ? 'active' : ''}`}
            aria-pressed={errorCode === entry.code}
            title={`${entry.label} — ${entry.remedy}`}
            onClick={() => onSelectError(errorCode === entry.code ? null : entry.code)}
          >
            {entry.code} · {entry.shortLabel}
          </button>
        ))}
      </div>
    ) : null}
  </>
);

interface QuizScoreBannerProps {
  hits: number;
  misses: number;
  answered: number;
  pct: number;
  total: number;
}

export const QuizScoreBanner = ({
  hits,
  misses,
  answered,
  pct,
  total,
}: QuizScoreBannerProps) => (
  <>
    <span>
      CADERNO DE QUESTÕES · <b>{hits} ACERTOS</b> / <b>{misses} REVISAR</b> (TOTAL:{' '}
      {total})
    </span>
    <span>
      {answered ? `${pct}% DE APROVEITAMENTO` : 'RESPONDA ANTES DE REVELAR O GABARITO'}
    </span>
  </>
);
