"use strict";

// Завдання 1
var task1 = function () {
  alert("0.1 + 0.2 = " + (0.1 + 0.2).toFixed(1));
};

// Завдання 2
var task2 = function () {
  alert("'1' + 2 = " + (Number("1") + 2));
};

// Завдання 3
var task3 = function () {
  var flashSizeGb = prompt("Введіть обсяг флешки (ГБ):");
  flashSizeGb = Number(flashSizeGb);
  if (isNaN(flashSizeGb) || flashSizeGb <= 0) {
    alert("Введіть правильний обсяг флешки!");
  } else {
    var fileSizeMb = 820;
    var flashSizeMb = flashSizeGb * 1024;
    var filesCount = Math.floor(flashSizeMb / fileSizeMb);
    alert(
      "На флешку обсягом " +
        flashSizeGb +
        " ГБ поміститься " +
        filesCount +
        " файлів по 820 МБ."
    );
  }
};

// Завдання 4
var task4 = function () {
  var money = prompt("Введіть суму грошей у гаманці (грн):");
  var chocoPrice = prompt("Введіть ціну однієї шоколадки (грн):");
  money = Number(money);
  chocoPrice = Number(chocoPrice);
  if (isNaN(money) || money <= 0) {
    alert("Введіть правильну суму грошей!");
  } else if (isNaN(chocoPrice) || chocoPrice <= 0) {
    alert("Введіть правильну ціну шоколадки!");
  } else {
    var chocolates = Math.floor(money / chocoPrice);
    var change = (money - chocolates * chocoPrice).toFixed(2);
    alert(
      "Ви можете купити " +
        chocolates +
        " шоколадок(ку) і у вас залишиться " +
        change +
        " грн здачі."
    );
  }
};

// Завдання 5
var task5 = function () {
  var num = prompt("Введіть тризначне число:");
  num = Number(num);
  if (isNaN(num) || num < 100 || num > 999) {
    alert("Введіть коректне тризначне число!");
  } else {
    var hundreds = Math.floor(num / 100);
    var tens = Math.floor((num % 100) / 10);
    var units = num % 10;
    var reversed = units * 100 + tens * 10 + hundreds;
    alert("Число " + num + " задом наперед: " + reversed);
  }
};
