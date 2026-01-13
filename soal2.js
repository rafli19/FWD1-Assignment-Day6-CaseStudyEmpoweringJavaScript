function categorizeNumbers(...numbers) {
    const arrayBilanganGenap = numbers.filter(num => num % 2 === 0);
    const arrayBilanganGanjil = numbers.filter(num => num % 2 !== 0);

    return {
        arrayBilanganGenap,
        arrayBilanganGanjil
    };
}

const contohAngka = [23, 91, 87, 54, 39, 47, 11, 63, 76, 30];
console.log(categorizeNumbers(...contohAngka));