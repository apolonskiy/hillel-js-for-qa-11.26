

function withdraw(amount, balance) {
  if (amount === 0) {
    return NaN;
  } else if (amount > balance) {
    return false;
  } else {
    return balance - amount;
  }
}

console.log(withdraw(0, 300)); // "Для проведення операції введіть суму більшу за нуль"
console.log(withdraw(500, 300)); // "Недостатньо коштів на рахунку"
console.log(withdraw(100, 300)); // "Операція зняття коштів проведена успішно"


function withdrawEarlyReturn(amount, balance) {
  if (amount === 0 || amount > balance) {
    return 'Could not withdraw money.';
  }

  return balance - amount;
}

console.log(withdrawEarlyReturn(0, 300)); // "Для проведення операції введіть суму більшу за нуль"
console.log(withdrawEarlyReturn(500, 300)); // "Недостатньо коштів на рахунку"
console.log(withdrawEarlyReturn(100, 300)); // "Операція зняття коштів проведена"

function withdrawWithSwitchCase(amount, balance) {
  switch (true) {
    case amount === 0:
      return 'Could not withdraw money.';
    case amount > balance:
      return 'Could not withdraw money.';
    default:
      return balance - amount;
  }
  console.log('finished');
}

console.log(withdrawWithSwitchCase(0, 300)); // "Для проведення операції введіть суму більшу за нуль"
console.log(withdrawWithSwitchCase(500, 300)); // "Недостатньо коштів на рахунку"
console.log(withdrawWithSwitchCase(100, 300)); // "Операція зняття коштів проведена"