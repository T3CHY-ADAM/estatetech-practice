const propertyTitle = "Spacious 7 Room Storey Building, Rafin Guza";
const annualRent = 5000000;
const bedrooms = 7;
const visitorBedrooms = 5;
const visitorBudget = 4500000;
if (annualRent <= visitorBudget) {
    console.log(`Within Budget: ${propertyTitle} is affordable`);
} else {
    console.log(`Above Budget: ${propertyTitle} is too expensive`);
}

if (bedrooms === visitorBedrooms) {
    console.log(`The ${propertyTitle} matches the visitor's bedroom preference`);
} else {
    console.log(`The ${propertyTitle} does not match the visitor's bedroom preference`);
}