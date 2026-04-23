
    
//6 Declare the product object
let product1 = {
    name: "Inyange Milk 1L",
    category: "Dairy",
    price: 1200, // RWF
    quantity: 30,
    minStockLevel: 10,
    discountRate: 0.15
};

// Two-line product summary
console.log(`Product: ${product1.name} (${product1.category})`);
console.log(`Price: ${product1.price} RWF | Quantity: ${product1.quantity} | Discount: ${product1.discountRate * 100}%`);

//
let totalStockValue = product1.price * product1.quantity;
console.log(`Total Stock Value: ${totalStockValue} RWF`);
//#2 Discount per unit
let discountPerUnit = product1.price * product1.discountRate;
console.log(`Discount per unit: ${discountPerUnit} RWF`);
//#3 Price after discount
let priceAfterDiscount = product1.price - discountPerUnit;
console.log(`Price after discount: ${priceAfterDiscount} RWF`);


//Q8 stock Status
if (product1.quantity === 0) {
    console.log(`${product1.name}: OUT OF STOCK — Reorder immediately!`);
} else if (product1.quantity < product1.minStockLevel) {
    console.log(`${product1.name}: LOW STOCK — ${product1.quantity} units remaining.`);
} else if (product1.quantity <= 50) {
    console.log(`${product1.name}: Healthy stock — ${product1.quantity} units.`);
} else {
    console.log(`${product1.name}: Well stocked — ${product1.quantity} units.`);
}


//Q9 product2
const product2 = {
  name: "Rice",
  category: "Food",
  price: 1200,
  quantity: 30,
  minStockLevel: 15,
  discountRate: 0.10
};
//summary for product2
console.log(`Product: ${product2.name} (${product2.category})`);
console.log(`Price: ${product2.price} RWF | Quantity: ${product2.quantity}`);

//product2 calculations
let totalValue = product2.price * product2.quantity;
let discount2 = product2.price * product2.discountRate;
let discountedPrice2 = product2.price - discount2;

console.log(`Total value: ${totalValue} RWF`);
console.log(`Discounted price: ${discountedPrice2} RWF`);
//product2 stock status
if (product2.quantity === 0) {
    console.log(`${product2.name}: OUT OF STOCK`);
} else if (product2.quantity < product2.minStockLevel) {
    console.log(`${product2.name}: LOW STOCK`);
} else {
    console.log(`${product2.name}: STOCK OK`);
}

//price comparison block

if (product1.price < product2.price) {
    console.log(`${product1.name} is the budget pick. Difference: ${product2.price - product1.price} RWF`);
} else if (product2.price < product1.price) {
    console.log(`${product2.name} is the budget pick. Difference: ${product1.price - product2.price} RWF`);
} else {
    console.log("Both products are the same price.");
}



//Q10 combined alert system 
//#1 eitherout of stock
if (product1.quantity === 0 || product2.quantity === 0) {
    console.log("URGENT: One or more products are OUT OF STOCK!");
}
//#2Both low stock
if (
    product1.quantity < product1.minStockLevel &&
    product2.quantity < product2.minStockLevel
) {
    console.log("RESTOCK ALERT: Both products are running low!");
}
//#3 Premium item at risk
if (
    (product1.price > 1500 && product1.quantity < product1.minStockLevel) ||
    (product2.price > 1500 && product2.quantity < product2.minStockLevel)
) {
    console.log("PRIORITY REORDER: High-value item at risk!");
}
//4 All clear 
if (
    product1.quantity !== 0 &&
    product2.quantity !== 0 &&
    product1.quantity >= product1.minStockLevel &&
    product2.quantity >= product2.minStockLevel
) {
    console.log("Inventory status: all products OK.");
}


//Q11 inventory report
console.log("\n================ INVENTORY REPORT ================\n");

// 1. Total products
const totalProducts = 2;
console.log(`Total Products: ${totalProducts}`);

const totalValue1 = product1.price * product1.quantity;
const totalValue2 = product2.price * product2.quantity;

const combinedValue = totalValue1 + totalValue2;

console.log(`Combined Inventory Value: ${combinedValue} RWF`);

//most expensive product

let mostExpensiveName;
let mostExpensivePrice;

if (product1.price > product2.price) {
    mostExpensiveName = product1.name;
    mostExpensivePrice = product1.price;
} else if (product2.price > product1.price) {
    mostExpensiveName = product2.name;
    mostExpensivePrice = product2.price;
} else {
    mostExpensiveName = "Both products";
    mostExpensivePrice = product1.price;
}

console.log(`Most Expensive: ${mostExpensiveName} (${mostExpensivePrice} RWF)`);

//low-stock count
let lowStockCount = 0;

if (product1.quantity < product1.minStockLevel) {
    lowStockCount++;
}

if (product2.quantity < product2.minStockLevel) {
    lowStockCount++;
}

console.log(`Low Stock Items: ${lowStockCount}`);

console.log("Insight: Consider restocking low items and promoting the higher-priced product for better profit.");

console.log("\n=================================================\n");
