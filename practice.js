
let food = "Indomie Noodles";
let category = "Food";
let quantity = 20;
let price = 500;
let instock = true;

console.log(food);
console.log(category)
console.log(quantity);
console.log(typeof price);
console.log(instock);

console.log(`${food} (${category})- ${price} FRW Per Unit`);
console.log(`${quantity} units in stock: ${instock}`); 
console.log(`Total value: ${price} FRW`);

console.log(price >  10000);
console.log(quantity === 20);
console.log(quantity != 0);

if (quantity === 0) {
    console.log("CRITICAL: Out of stock. Reorder immediately.");
} else if (quantity < 10) {
    console.log("WARNING: Low stock. Consider reordering.");
} else if (quantity <= 50) {
    console.log("OK: Healthy stock level.");
} else {
    console.log("FULL: Warehouse well stocked.");
}



// 1. Create the product object
let product = {
    name: "Wireless Headphones",
    category: "Electronics",
    price: 50000, // RWF
    quantity: 25,
    inStock: true
};

// 2. Print each property on its own line
console.log(product.name);
console.log(product.category);
console.log(product.price);
console.log(product.quantity);
console.log(product.inStock);

// 3. Print a formatted summary sentence
console.log(`The product ${product.name} belongs to ${product.category}, costs ${product.price} RWF, and we have ${product.quantity} units in stock.`);

// 4. Apply 20% discount (reduce price)
product.price = product.price * 0.8;

// 5. Print the new price and confirm change
console.log(`New discounted price: ${product.price} RWF`);


