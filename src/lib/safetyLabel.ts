export function getPlainSafetySummary(status?: string | null, score?: number | null): {
  label: string;
  detail: string;
  tone: 'safe' | 'caution' | 'neutral';
} {
  if (status === 'CLEAN' && (score === null || score === undefined || score >= 80)) {
    return {
      label: 'Safe to run',
      detail: 'Safe to run · No file-deletion, secret-stealing, or prompt-injection commands',
      tone: 'safe',
    };
  }
  if (status === 'FINDINGS_DETECTED' || (score !== null && score !== undefined && score < 80)) {
    return {
      label: 'Review before running',
      detail: 'Caution · Contains shell or network commands — inspect findings before running',
      tone: 'caution',
    };
  }
  return {
    label: 'Not scanned yet',
    detail: 'Not scanned yet · Run SkillSpector before using in an agent',
    tone: 'neutral',
  };
}
