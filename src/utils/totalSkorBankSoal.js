export function hitungTotalSkorBankSoal(questions = [], examId) {
  return questions
    .filter((soal) => !examId || String(soal.exam_id) === String(examId))
    .reduce((total, soal) => {
      const nilai = Number(soal.bobot ?? soal.points ?? soal.score ?? 1);
      return total + (Number.isFinite(nilai) ? nilai : 0);
    }, 0);
}
