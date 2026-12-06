const propertyTitle = "3 Bedroom Bungalow";
const annualRent = 2500000;
const bedrooms = 3;
const propertyArea = "Hayin Banki";

const visitorBudget = 3000000;
const visitorBedrooms = 2;
const visitorArea = "Kawo";
//Passing case
console.log("Budget condition:", annualRent <= visitorBudget); //Budget condition = true
console.log("Bedroom condition:", bedrooms >= visitorBedrooms); //Bedroom condition = true

console.log("Area condition:", propertyArea === visitorArea); //Area condition = false
//Expected outcome = No Match
if ((annualRent <= visitorBudget) && (bedrooms >= visitorBedrooms) && (propertyArea === visitorArea)) { 
    console.log(`Match found: ${propertyTitle} meets the visitor's budget, area and bedroom requirements.`);
} else {
    console.log(`No Match: ${propertyTitle} does not meet all the visitor's requirements.`);
} 

if (visitorArea === "Kawo" || visitorArea === "Hayin Banki") { //true || false = true
    console.log(`The visitor's preferred area, ${visitorArea}, is supported`);
} else {
    console.log(`The visitor's preferred area, ${visitorArea}, is not supported`);
} //Expected outcome = Match found

if (annualRent <= visitorBudget && propertyArea !== "Kawo") { //true && true = true
    console.log("Match found: Property meets the visitor's requirements."); 
} else {
    console.log("No Match: Property does not meet the visitor's requirements.");
} //Expected outcome = Match found