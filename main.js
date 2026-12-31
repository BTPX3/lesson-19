// #1
function sumArray(numbers) {
  const sum = numbers.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
  return sum;
}

// #2 doubleArrayElements(numbers): новий масив без зміни вхідного.
function doubleArrayElements(numbers) {
  const doubled = numbers.map((number) => number * 2);
  return doubled;
}

// #3 trim-рядки від 2 символів; дублікати без урахування регістру відхиляються.
class SkillsManager {
  #skills = [];
  #normalizedSet = new Set();

  addSkill(skill) {
    if (typeof skill !== "string") {
      return null;
    }

    const cleanSkill = skill.trim();
    const lowerSkill = cleanSkill.toLowerCase();

    if (cleanSkill.length < 2 || this.#normalizedSet.has(lowerSkill)) {
      return null;
    }

    this.#skills.push(cleanSkill);
    this.#normalizedSet.add(lowerSkill);

    return cleanSkill;
  }

  getAllSkills() {
    return this.#skills.slice();
  }
}

// #4 Початок – валідний YYYY-MM-DD; модель дати – UTC-північ.
// Використовувати getUTCDate/setUTCDate та toISOString().slice(0, 10).
// Не поєднувати локальний setDate() з UTC-форматуванням.
function DateCalculator(initialDate) {
  // Перевірити точний UTC-раундтрип YYYY-MM-DD, щоб відхилити неможливу дату; зберігати UTC.
  const [year, month, day] = String(initialDate).split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));

  if (date.toISOString().slice(0, 10) !== initialDate) {
    throw new RangeError("Некоректна дата");
  }

  this.addDays = function (days) {
    // Додати цілу скінченну кількість календарних днів.
    if (!Number.isInteger(days)) {
      throw new RangeError("Некоректна кількість днів");
    }
    date.setUTCDate(date.getUTCDate() + days);
  };

  this.subtractDays = function (days) {
    // Відняти цілу скінченну кількість календарних днів.
    if (!Number.isInteger(days)) {
      throw new RangeError("Некоректна кількість днів");
    }
    date.setUTCDate(date.getUTCDate() - days);
  };

  this.getResult = function () {
    // Повернути YYYY-MM-DD у UTC.
    return date.toISOString().slice(0, 10);
  };
}

// --- Контрольні результати ручної перевірки ---
console.log("1. sumArray:");
console.log(sumArray([1, 2, 3, 4])); // 10
console.log(sumArray([]));           // 0

console.log("\n2. doubleArrayElements:");
const original = [1, 2, 3];
const doubled = doubleArrayElements(original);
console.log(doubled);                // [2, 4, 6]
console.log(original);               // [1, 2, 3]

console.log("\n3. SkillsManager:");
const skillsManager = new SkillsManager();
console.log(skillsManager.addSkill("  JavaScript  ")); // 'JavaScript'
console.log(skillsManager.addSkill("javascript"));     // null
console.log(skillsManager.addSkill(" a "));            // null
console.log(skillsManager.addSkill("   "));            // null
console.log(skillsManager.getAllSkills());             // ['JavaScript']

console.log("\n4. DateCalculator:");
const dateCalculator = new DateCalculator("2024-03-30");
dateCalculator.addDays(2);
console.log(dateCalculator.getResult());               // '2024-04-01'

dateCalculator.subtractDays(32);
console.log(dateCalculator.getResult());               // '2024-02-29'

try {
  new DateCalculator("2023-02-29");
} catch (error) {
  console.log(error.name);                             // RangeError
}

try {
  dateCalculator.addDays(1.5);
} catch (error) {
  console.log(error.name);                             // RangeError
}

try {
  dateCalculator.subtractDays(Infinity);
} catch (error) {
  console.log(error.name);                             // RangeError
}

export { sumArray, doubleArrayElements, SkillsManager, DateCalculator };