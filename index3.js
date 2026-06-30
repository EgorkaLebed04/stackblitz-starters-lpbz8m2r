let bonusBalance = 500;
let buySumm = 3000;
let buyCost = -2;

let normalPercent = 10;
let highPercent = 20;
let bonusPercenr = 5;

let lastPercent;

if (buyCost > 0) {
  bonusBalance > 5000 ? (lastPercent = 25) : (lastPercent = 15);
} else {
  bonusBalance > 5000 ? (lastPercent = 20) : (lastPercent = 10);
}

console.log(`Процент от покупки: ${lastPercent}`);
