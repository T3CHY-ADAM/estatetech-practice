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

// Six list items will appear
//The first item will be Hayin Banki - 1800000 - Within budget
//The last item will be Rafin Guza - 3600000 - Too expensive
//Creating one li before the loop will result in only one item, showing the last property's infor,ation
for (let i = 0; i < propertyAreas.length; i++) {
    let listItem = document.createElement("li");
    listItem.textContent = `${propertyAreas[i]} - ${annualRents[i]} - ${getRentStatus(annualRents[i], visitorBudget)}`;
    document.getElementById("propertyList").appendChild(listItem);
}   

