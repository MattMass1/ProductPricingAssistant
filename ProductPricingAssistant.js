const productName = "apple";
const costPerUnit = 1.50;
const basePrice = 2.00;
const discountRate = 0.20;
const salesTaxRate = 0.075; 
const fixedMonthlyCosts = 1800;

const discountedPrice = basePrice * (1-discountRate);
const finalPriceWithTax = discountedPrice * (1 + salesTaxRate);


const profitPerUnit = finalPriceWithTax - costPerUnit;

const breakEvenUnits = profitPerUnit <=0?0: Math.ceil(fixedMonthlyCosts/profitPerUnit);

const isProfitablePerUnit = profitPerUnit > 0;


console.log("You bought a(n)", productName);
console.log("This", productName, "costs", discountedPrice.toFixed(2), "because of our discount today");
console.log("Your total is", finalPriceWithTax.toFixed(2));

console.log("The profit per unit sold is", profitPerUnit.toFixed(2));
console.log(breakEvenUnits, "need to be sold before company breaks even");
console.log("Is it profitable per unit?", isProfitablePerUnit);