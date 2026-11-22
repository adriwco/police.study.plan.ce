import { ErrorCode } from '@/types/study';

export interface ErrorCodeMeta {
  code: ErrorCode;
  label: string;
  shortLabel: string;
  remedy: string;
}

export const ERROR_CODES: ErrorCodeMeta[] = [
  {
    code: 'E1',
    label: 'Não sabia o conteúdo',
    shortLabel: 'Não sabia',
    remedy: 'Voltar à teoria e reescrever o resumo',
  },
  {
    code: 'E2',
    label: 'Confundi dois conceitos',
    shortLabel: 'Confundi',
    remedy: 'Montar tabela comparativa lado a lado',
  },
  {
    code: 'E3',
    label: 'Prazo, número ou rol da lei',
    shortLabel: 'Lei seca',
    remedy: 'Transformar em flashcard e reler o artigo',
  },
  {
    code: 'E4',
    label: 'Interpretação do enunciado',
    shortLabel: 'Enunciado',
    remedy: 'Sublinhar o comando antes das alternativas',
  },
  {
    code: 'E5',
    label: 'Pegadinha (sempre/nunca/apenas)',
    shortLabel: 'Pegadinha',
    remedy: 'Aumentar volume de questões da banca',
  },
  {
    code: 'E6',
    label: 'Chute certo (conta como erro)',
    shortLabel: 'Chute certo',
    remedy: 'Revisar o tópico como se tivesse errado',
  },
];

export const ERROR_CODE_MAP: Record<ErrorCode, ErrorCodeMeta> = Object.fromEntries(
  ERROR_CODES.map((entry) => [entry.code, entry]),
) as Record<ErrorCode, ErrorCodeMeta>;

export const isErrorCode = (value: unknown): value is ErrorCode =>
  typeof value === 'string' && value in ERROR_CODE_MAP;
