const propertyTitle = "4 Bedroom Terrace Duplex with BQ";
const annualRent = 3800000;
const visitorBudget = 3000000;
//PREDICTIONS
//annualRent = 2800000 is within budget
//annualRent = 3000000 is also within budget
//annualRent = 3500000 is slightly above budget
//annualRent = 3800000 is too expensive
if (annualRent <= visitorBudget) {
    console.log(`${propertyTitle} is within budget`);
} else if (annualRent <= visitorBudget + 500000) {
    console.log(`${propertyTitle} is slightly above budget`);
} else {
    console.log(`${propertyTitle} is too expensive`);
}