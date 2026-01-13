function calculateNilaiSiswa(nilai = []) {
  if (nilai.length === 0) {
    console.log({
      totalNilaiSemesterGenap: 0,
      totalNilaiSemesterGanjil: 0,
      rataRataNilaiSemesterGenap: 0,
      rataRataNilaiSemesterGanjil: 0
    });
    return;
  }

  const { totalGanjil, totalGenap } = nilai.reduce((acc, val, idx) => {
    if (idx % 2 === 0) {
      acc.totalGanjil += val;
    } else {
      acc.totalGenap += val;
    }
    return acc;
  }, { totalGanjil: 0, totalGenap: 0 });

  const jumlahGanjil = Math.ceil(nilai.length / 2); // Untuk menangani jika jumlah ganjil
  const jumlahGenap = Math.floor(nilai.length / 2);

  const hasil = {
    totalNilaiSemesterGenap: totalGenap,
    totalNilaiSemesterGanjil: totalGanjil,
    rataRataNilaiSemesterGenap: jumlahGenap > 0 ? totalGenap / jumlahGenap : 0,
    rataRataNilaiSemesterGanjil: jumlahGanjil > 0 ? totalGanjil / jumlahGanjil : 0
  };

  console.log(hasil);
}

const nilaiSiswa = [85, 90, 78.5, 92.25, 67.5, 75.27, 85, 97.25];
calculateNilaiSiswa(nilaiSiswa);