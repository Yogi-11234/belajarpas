export const STYLE_ORDER = ['V', 'A', 'K'];
export const REQUIRED_ANSWER_COUNT = 8;

export function calculateScores(answers) {
  if (!Array.isArray(answers) || answers.length !== REQUIRED_ANSWER_COUNT) {
    throw new Error(
      `Jawaban harus berupa array berisi ${REQUIRED_ANSWER_COUNT} elemen.`
    );
  }

  const scores = { V: 0, A: 0, K: 0 };
  const lastIndex = { V: -1, A: -1, K: -1 };

  answers.forEach((choice, index) => {
    if (!STYLE_ORDER.includes(choice)) {
      throw new Error(
        `Jawaban pada pertanyaan ke-${index + 1} tidak valid: ${String(choice)}`
      );
    }
    scores[choice] += 1;
    lastIndex[choice] = index;
  });

  return { scores, lastIndex };
}

export function calculateResult(answers) {
  const { scores, lastIndex } = calculateScores(answers);
  const maxScore = Math.max(scores.V, scores.A, scores.K);
  const tiedStyles = STYLE_ORDER.filter((style) => scores[style] === maxScore);
  const isTie = tiedStyles.length > 1;

  let winner = tiedStyles[0];
  let tieBreakQuestion = null;

  if (isTie) {
    winner = tiedStyles.reduce((best, current) =>
      lastIndex[current] > lastIndex[best] ? current : best
    );
    tieBreakQuestion = lastIndex[winner] + 1;
  }

  return {
    winner,
    scores,
    maxScore,
    isTie,
    tiedStyles,
    lastIndex,
    tieBreakQuestion,
    total: scores.V + scores.A + scores.K,
  };
}