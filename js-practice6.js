const propertyAreas = ["Hayin Banki", "Kawo", "Barnawa", "Malali", "Narayi", "Rafin Guza"];
const annualRents = [1800000, 2500000, 3200000, 1500000, 4000000, 3600000];
//Prediction
//annualRents [0] = 1800000
//annualRents [3] = 1500000
//propertyAreas [2] = Barnawa
//annualRents.length = 6
//last property area = Rafin Guza
//annualRents [6] = undefined
console.log("First Property Rent:", annualRents[0]);
console.log("Fourth Property Rent:", annualRents[3]);
console.log("Third Property Area:", propertyAreas[2]);
console.log("Number of Annual  Rents (Before):", annualRents.length);
console.log("Last Property Area:", propertyAreas[propertyAreas.length - 1]);
console.log("Sixth Annual Rent  list:", annualRents[5]);
console.log("Seventh rent before push:", annualRents[6]);  //undefined

annualRents.push(2200000);
//Second push predictions
//annualRents.length = 8
//annualRents[6] = 2200000
//annualRents[annualRents.length - 1] = 2700000
annualRents.push(2700000);

console.log("Typed index 6:", annualRents[6]);
console.log("Last rent dynamically:", annualRents[annualRents.length - 1]);
console.log("Update array length:", annualRents.length);


console.log("Number of annual rents:", annualRents.length);
console.log("Last Property annual Rent:", annualRents[annualRents.length - 1]);
//A new rent now exists at index 6, but there is no matching property area
//The two arrays are out of step
console.log("Seventh property area:", propertyAreas[6]);   //undefined

const visitorBudget = 3000000;
const position = 5;
//position 1: annualRents[1] = 2500000, limit 3500000, so within budget
//position 2: annualRents[2] = 3200000, limit 3500000, so Slightly aboventhe budget
//position 4: annualRents[4] = 4000000, limit 3500000,  so Too expensive
//position 5: annualRents[5] = 3600000, limit 3500000, so Too expensive
//annualRents[position] = 4000000 is too expensive
if (annualRents[position] <= visitorBudget) {    
    console.log(`${propertyAreas[position]} is within the budget`);  
} else if (annualRents[position] <= visitorBudget + 500000) {    
    console.log(`${propertyAreas[position]} is slightly above the budget`); 
} else {
    console.log(`${propertyAreas[position]} is too expensive`);
}