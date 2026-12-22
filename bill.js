// bill.js: splits a restaurant bill between friends. Some of it is wrong.
export function total(items) {
  let sum = 0;
  for (let i = 0; i < items.length; i += 1) sum += items[i].price;
  return sum;
}

export function withTip(amount, percent) {
  return amount + (amount * percent) / 100;
}

export function eachPays(amount, people) {
  if (people < 1) throw new Error('At least one person must pay');
  return Math.round((amount / people) * 100) / 100;
}