const visitorBudget = 3000000;
const propertyAreas = ["Hayin Banki", "Kawo", "Barnawa", "Malali", "Narayi", "Rafin Guza"];
const annualRents = [1800000, 2500000, 3200000, 1500000, 4000000, 3600000, 2200000, 2700000];
//1. Hayin Banki: 1800000 = within budget
//2. Kawo: 2500000 = within budget
//3. Barnawa: 3200000 = slightly above budget
//4. Malali: 1500000 = within budget
//5. Narayi: 4000000 = too expensive
//6. Rafin Guza: 3600000 = too expensive
//6 lines will print in total
//Last line: Rafin Guza is too expensive
for (let i = 0; i < propertyAreas.length; i++) {
    if (annualRents[i] <= visitorBudget) {    
        console.log(`${propertyAreas[i]} is within the budget`);  
    } else if (annualRents[i] <= visitorBudget + 500000) {    
        console.log(`${propertyAreas[i]} is slightly above the budget`); 
    } else {
        console.log(`${propertyAreas[i]} is too expensive`);
    }
}
