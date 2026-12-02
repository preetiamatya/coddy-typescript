// Create the ProductCatalog interface
interface ProductCatalog {
    [key: string]: number;
}

let inventory: ProductCatalog = {
    "laptop": 15,
    "mouse": 50,
    "keyboard": 25,
    "monitor": 8,
};

// Create the getStockLevel function

function getStockLevel(catalog: ProductCatalog, productName: string): number {
    return catalog[productName] ?? 0;
}

// Create the updateStock function
function updateStock(catalog: ProductCatalog, productName: string, newQuantity: number): void {
    catalog[productName] = newQuantity;

}

// Create the getTotalStock function
function getTotalStock(catalog: ProductCatalog,): number {
    return Object.values(catalog).reduce((total, quantity) => total + quantity, 0);

}

console.log(getStockLevel(inventory, "laptop")); // Output: 15
console.log(getStockLevel(inventory, "tablet")); // Output: 0
console.log(getTotalStock(inventory)); // Output: 98
updateStock(inventory, "mouse", 75); // Output: 60
updateStock(inventory, "webcam", 12);
console.log(getStockLevel(inventory, "webcam")); // Output: 75
console.log(getStockLevel(inventory, "mouse")); // Output: 12
console.log(getStockLevel(inventory, "webcam")); // Output: 12
console.log(getTotalStock(inventory))


