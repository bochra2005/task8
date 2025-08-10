console.log("Partie 1");
console.log("Exercice 1");
const add = (a, b) => a + b;
const square = x => x * x;
const isEven = num => num % 2 === 0;
console.log(add(4, 5));      
console.log(square(2));      
console.log(isEven(3));      
console.log(isEven(8));

console.log("Exercice 2");
const prices = [100, 200, 300, 400, 500];
const discountedPrices = prices.map(price=>`$${price*0.9}`)
console.log("Original prices",prices);
console.log("Discounted prices",discountedPrices);

console.log("Exercice 3");
const songs = [
  { title: "Song A", duration: 120 },
  { title: "Song B", duration: 300 },
  { title: "Song C", duration: 180 },
  { title: "Song D", duration: 240 }
];
const longSongs = songs.filter(song =>song.duration>=180)
console.log("Songs >=3 minutes: ",longSongs);

console.log("Partie 2 : Expense Tracker");
const expenses = [
{ category: "Food", amount: 120 },
{ category: "Transport", amount: 50 },
{ category: "Entertainment", amount: 80 },
{ category: "Food", amount: 60 },
{ category: "Transport", amount: 40 }
];
const food = expenses.filter(expense=>expense.category=="Food")
console.log("Food expenses",food);
const total = expenses.reduce((total,expense)=>total+expense.amount,0);
console.log("Total expenses",total);
const groupe = expenses.reduce((grouped,expense)=>{
      grouped[expense.category] = (grouped[expense.category] || 0) + expense.amount;
  return grouped;
}, {});

console.log("Grouped Expenses:", groupe);



