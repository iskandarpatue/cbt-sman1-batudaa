export function hitungTotalSkorBankSoal(questions = [], examId) {
  return questions
    .filter((soal) => soal.exam_id === examId)
    .reduce((total, soal) => {
      // Sesuaikan nama kolom skor/bobot jika berbeda dari `points` / `bobot` / `score`
      const nilai = Number(soal.points ?? soal.bobot ?? soal.score ?? 1);
      return total + (Number.isFinite(nilai) ? nilai : 0);
    }, 0);
}
