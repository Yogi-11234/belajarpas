import { calculateResult, STYLE_ORDER } from '../src/utils/scoring.js';

function getExpectedWinnerByRule(answers) {
  const scores = { V: 0, A: 0, K: 0 };
  const lastQuestion = { V: -1, A: -1, K: -1 };

  answers.forEach((choice, index) => {
    scores[choice] += 1;
    lastQuestion[choice] = index + 1;
  });

  const maxScore = Math.max(scores.V, scores.A, scores.K);
  const tied = STYLE_ORDER.filter((style) => scores[style] === maxScore);

  if (tied.length === 1) {
    return { winner: tied[0], isTie: false, scores };
  }

  const winner = tied.reduce((best, current) =>
    lastQuestion[current] > lastQuestion[best] ? current : best
  );

  return { winner, isTie: true, scores };
}

describe('calculateResult — validasi input', () => {
  it('melempar error jika jumlah jawaban bukan 8', () => {
    expect(() => calculateResult(['V', 'A'])).toThrow();
    expect(() => calculateResult(Array(9).fill('V'))).toThrow();
  });

  it('melempar error jika ada nilai jawaban tidak valid atau kosong', () => {
    const invalid = ['V', 'A', 'K', 'V', 'A', 'K', 'V', null];
    expect(() => calculateResult(invalid)).toThrow();
  });
});

describe('calculateResult — aturan seri 4-4-0', () => {
  it('V-A seri 4-4-0: A menang karena soal terakhir A > V', () => {
    const result = calculateResult(['V', 'V', 'V', 'V', 'A', 'A', 'A', 'A']);
    expect(result.scores).toEqual({ V: 4, A: 4, K: 0 });
    expect(result.isTie).toBe(true);
    expect(result.winner).toBe('A');
    expect(result.tieBreakQuestion).toBe(8);
  });

  it('V-K seri 4-4-0: V menang karena V mengisi soal 8', () => {
    const result = calculateResult(['K', 'K', 'K', 'K', 'V', 'V', 'V', 'V']);
    expect(result.scores).toEqual({ V: 4, A: 0, K: 4 });
    expect(result.isTie).toBe(true);
    expect(result.winner).toBe('V');
    expect(result.tieBreakQuestion).toBe(8);
  });

  it('A-K seri 4-4-0: A menang karena A mengisi soal 8', () => {
    const result = calculateResult(['A', 'K', 'A', 'K', 'K', 'K', 'A', 'A']);
    expect(result.scores).toEqual({ V: 0, A: 4, K: 4 });
    expect(result.isTie).toBe(true);
    expect(result.winner).toBe('A');
    expect(result.tieBreakQuestion).toBe(8);
  });
});

describe('calculateResult — aturan seri 3-3-2', () => {
  it('V-A seri 3-3-2 dengan soal 8 milik K (gaya non-seri): A tetap menang', () => {
    const result = calculateResult(['V', 'V', 'V', 'A', 'A', 'A', 'K', 'K']);
    expect(result.scores).toEqual({ V: 3, A: 3, K: 2 });
    expect(result.isTie).toBe(true);
    expect(result.winner).toBe('A');
    expect(result.tieBreakQuestion).toBe(6);
  });

  it('V-K seri 3-3-2 dengan soal 8 milik A (gaya non-seri): V menang', () => {
    const result = calculateResult(['K', 'K', 'K', 'V', 'V', 'A', 'V', 'A']);
    expect(result.scores).toEqual({ V: 3, A: 2, K: 3 });
    expect(result.isTie).toBe(true);
    expect(result.winner).toBe('V');
    expect(result.tieBreakQuestion).toBe(7);
  });

  it('A-K seri 3-3-2 dengan soal 8 milik V (gaya non-seri): K menang', () => {
    const result = calculateResult(['A', 'A', 'A', 'K', 'K', 'V', 'K', 'V']);
    expect(result.scores).toEqual({ V: 2, A: 3, K: 3 });
    expect(result.isTie).toBe(true);
    expect(result.winner).toBe('K');
    expect(result.tieBreakQuestion).toBe(7);
  });
});

describe('calculateResult — exhaustive seluruh 6.561 kombinasi jawaban', () => {
  it('selalu menghasilkan tepat 1 pemenang valid dan 1.890 kombinasi seri sesuai aturan', () => {
    const totalCombinations = 3 ** 8;
    let totalChecked = 0;
    let tieCount = 0;
    let tie440Count = 0;
    let tie332Count = 0;
    const winnerCounts = { V: 0, A: 0, K: 0 };

    for (let mask = 0; mask < totalCombinations; mask += 1) {
      let current = mask;
      const answers = [];

      for (let i = 0; i < 8; i += 1) {
        answers.push(STYLE_ORDER[current % 3]);
        current = Math.floor(current / 3);
      }

      const actual = calculateResult(answers);
      const expected = getExpectedWinnerByRule(answers);

      expect(actual.total).toBe(8);
      expect(actual.winner).toBe(expected.winner);
      expect(actual.isTie).toBe(expected.isTie);
      expect(actual.scores).toEqual(expected.scores);

      winnerCounts[actual.winner] += 1;

      if (actual.isTie) {
        tieCount += 1;
        const signature = Object.values(actual.scores)
          .sort((a, b) => b - a)
          .join('-');

        if (signature === '4-4-0') {
          tie440Count += 1;
        } else if (signature === '3-3-2') {
          tie332Count += 1;
        } else {
          throw new Error(`Pola seri tidak terduga: ${signature}`);
        }
      }

      totalChecked += 1;
    }

    expect(totalChecked).toBe(6561);
    expect(tie440Count).toBe(210);
    expect(tie332Count).toBe(1680);
    expect(tieCount).toBe(1890);
    expect(winnerCounts).toEqual({ V: 2187, A: 2187, K: 2187 });
  });
});