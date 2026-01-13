const _ = require('lodash');

const people = [
  { name: 'Joko', age: 30, nationality: 'Indonesia' },
  { name: 'Ridwan Hanif', age: 40, nationality: 'Malaysia' },
  { name: 'Angelina Christie', age: 30, nationality: 'Indonesia' },
  { name: 'Songpatakot', age: 40, nationality: 'Thailand' },
  { name: 'Ryu Osaki', age: 50, nationality: 'Japan' },
  { name: 'Frank Ocean', age: 30, nationality: 'Canada' },
  { name: 'Grace Liu', age: 50, nationality: 'Singapore' },
  { name: 'Hadi Kurniawan', age: 40, nationality: 'Indonesia' },
  { name: 'Ivan', age: 30, nationality: 'Indonesia' },
  { name: 'Abdullah Judy', age: 60, nationality: 'Malaysia' }
];

// Fungsi modular untuk filter berdasarkan usia maksimal
function filterByAge(people, maxAge) {
  return _.filter(people, person => person.age < maxAge);
}

// Fungsi modular untuk groupBy berdasarkan nationality
function groupByNationality(filteredPeople) {
  return _.groupBy(filteredPeople, 'nationality');
}

// Fungsi utama yang menggabungkan filter dan groupBy
// Bisa menerima parameter berbeda: array people dan usia maksimal
function processPeopleByAgeAndNationality(people, maxAge) {
  const filteredPeople = filterByAge(people, maxAge);
  const groupedByNationality = groupByNationality(filteredPeople);
  return groupedByNationality;
}

// Contoh penggunaan dengan parameter (tidak hardcoded)
const maxAge = 35;
const result = processPeopleByAgeAndNationality(people, maxAge);

console.log('Hasil GroupBy berdasarkan Nationality (usia < 35):', result);