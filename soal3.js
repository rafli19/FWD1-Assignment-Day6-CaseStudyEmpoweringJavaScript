function processStudents(students) {
  const studentsWithAvg = students.map(student => {
    const rataRataNilai = student.nilaiNilai.reduce((acc, nilai) => acc + nilai, 0) / student.nilaiNilai.length;
    return {
      ...student,
      nama: student.nama.toUpperCase(),
      rataRataNilai
    };
  });

  const filteredStudents = studentsWithAvg.filter(student => student.rataRataNilai > 85);

  const sortedStudents = filteredStudents.sort((a, b) => b.id - a.id);

  sortedStudents.forEach(student => {
    console.log(`Id: ${student.id}`);
    console.log(`Nama: ${student.nama}`);
    console.log(`Jurusan: ${student.jurusan}`);
    console.log(`Nilai: [${student.nilaiNilai.join(', ')}]`);
    console.log(`Rata Rata Nilai: ${student.rataRataNilai.toFixed(2)}`);
    console.log('=================================');
  });
}

const arrayObjectSiswa = [
  { id: 1100, nama: "Budi", jurusan: "Sistem Komputer", nilaiNilai: [80, 90, 75] },
  { id: 1210, nama: "Siti", jurusan: "Teknik Informatika", nilaiNilai: [90, 100, 67] },
  { id: 1232, nama: "Andi", jurusan: "Sistem Informasi", nilaiNilai: [78, 80, 100] },
  { id: 4324, nama: "Dewi", jurusan: "Teknik Komputer", nilaiNilai: [88, 60, 50] },
  { id: 5612, nama: "Rina", jurusan: "Sistem Komputer", nilaiNilai: [92, 75, 78] },
  { id: 1645, nama: "Joko", jurusan: "Teknik Informatika", nilaiNilai: [80, 60, 90] },
  { id: 972, nama: "Sari", jurusan: "Sistem Informasi", nilaiNilai: [95, 100, 100] },
];

processStudents(arrayObjectSiswa);