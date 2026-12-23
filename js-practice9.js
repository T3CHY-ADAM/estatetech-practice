const propertyAreas = ["Hayin Banki", "Kawo", "Barnawa", "Malali", "Narayi", "Rafin Guza"];
const annualRents = [1800000, 2500000, 3200000, 1500000, 4000000, 3600000];
const visitorBudget = 3000000;

function getRentStatus(rent, budget) {
    if (rent <= budget) {
        return "Within budget";
    } else if (rent <= budget + 500000) {
        return "Slightly above budget";
    } else {
        return "Too expensive";
    }
}
document.getElementById("propertyHeading").textContent = `Properties within a budget of ${visitorBudget} NGN`;
// The loop will execute six times.
// The paragraph will be updated during every iteration.
// After loop finishes, Rafin Guza - Too  expensive will remain visible
for (let i = 0; i < propertyAreas.length; i++) {
    document.getElementById("propertyInfo").textContent = `${propertyAreas[i]} - ${getRentStatus(annualRents[i], visitorBudget)}`;
}
