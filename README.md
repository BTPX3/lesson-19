# Домашнє завдання 19. Методи масивів, класи та робота з датою (UTC)

## Мета проєкту
Закріплення навичок роботи з методами масивів (`reduce`, `map`), створення класів із приватними полями (`SkillsManager`), а також виконання точних календарних обчислень у форматі UTC без залежності від локального часового поясу (`DateCalculator`).

## Технології та використані методи
* **JavaScript (ES6+)**
* **Node.js** — середовище виконання
* `Array.prototype.reduce()` — обчислення суми елементів масиву
* `Array.prototype.map()`, `Array.prototype.slice()` — трансформація та поверхневе копіювання масивів без мутації оригіналу
* `Set`, `String.prototype.trim()`, `String.prototype.toLowerCase()` — нормалізація рядків та контроль унікальності без урахування регістру
* `Date.UTC()`, `getUTCDate()`, `setUTCDate()`, `toISOString()` — робота з датами в UTC-півночі та валідація календарних значень

## Запуск проєкту
Для виконання скрипту виконайте в терміналі з кореневої директорії проєкту:

```bash
node main.js
```

## Результати ручної перевірки

```text
1. sumArray:
10
0

2. doubleArrayElements:
[ 2, 4, 6 ]
[ 1, 2, 3 ]

3. SkillsManager:
JavaScript
null
null
null
[ 'JavaScript' ]

4. DateCalculator:
2024-04-01
2024-02-29
RangeError
RangeError
RangeError
```
