//завдання 1
for (let i = 1; i <= 10; i++) {
  console.log(i * i);
}
//завдання 2
const SAVED_PASSWORD = "qwerty";

while (true) {
  let userInput = prompt("Будь ласка, введіть пароль:");

  if (userInput === SAVED_PASSWORD) {
    console.log("Ви успішно увійшли в систему");
    break;
  } else {
    alert("Пароль невірний. Спробуйте ще раз.");
  }
}
//завдання 3
let sum = 0;

for (let i = 1; i <= 100; i++) {
  sum += i;
}

console.log("Сума чисел від 1 до 100 дорівнює:", sum);
//завдання 4
for (let i = 10; i <= 50; i++) {
  if (i % 5 === 0) {
    console.log(i);
  }
}
//завдання 5
const size = Number(prompt("Введіть розмір трикутника:"));
let row = "";

for (let i = 0; i < size; i++) {
  row += "*";
  console.log(row);
}
//завдання 6
const size6 = 10;
let square = "";

for (let i = 0; i < size6; i++) {
  for (let j = 0; j < size6; j++) {
    if (i === 0 || i === size6 - 1 || j === 0 || j === size6 - 1 || i === j) {
      square += "*";
    } else {
      square += " ";
    }
  }
  square += "\n";
}

console.log(square);

//завдання 7

const size7 = 10;
let square7 = "";

for (let i = 0; i < size7; i++) {
  for (let j = 0; j < size7; j++) {
    if (
      i === 0 ||
      i === size7 - 1 ||
      j === 0 ||
      j === size7 - 1 ||
      i + j === size7 - 1
    ) {
      square7 += "*";
    } else {
      square7 += " ";
    }
  }
  square7 += "\n";
}

console.log(square7);
