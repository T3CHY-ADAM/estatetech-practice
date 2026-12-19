const propertyAreas = ["Hayin Banki", "Kawo", "Barnawa", "Malali", "Narayi", "Rafin Guza"];
const annualRents = [1800000, 2500000, 3200000, 1500000, 4000000, 3600000];
const visitorBudget = 3000000;

//Test 1: 2800000, 3000000 = Within Budget
//Test 2: 3000000, 3000000 = Within Budget
//Test 3: 3500000, 3000000 = Slightly above the budget
//Test 4: Rent = 3500001, 3000000 = Too expensive
function getRentStatus(rent, budget) {
    if (rent <= budget) {
        return "Within budget";
    } else if (rent <= budget + 500000) {
        return "Slightly above budget";
    } else {
        return "Too expensive";
    }
}

console.log(getRentStatus(2800000, visitorBudget));
console.log(getRentStatus(3000000, visitorBudget));
console.log(getRentStatus(3500000, visitorBudget));
console.log(getRentStatus(3500001, visitorBudget));

//Hayin Banki - Within Budget
//Kawo - Within Budget
//Barnawa - Slightly above budget
//Malali - Within Budget
//Narayi - Too expensive
//Rafin Guza - Too expensive
for (let i = 0; i < propertyAreas.length; i++) {
    console.log(`${propertyAreas[i]} - ${getRentStatus(annualRents[i], visitorBudget)}`);
}