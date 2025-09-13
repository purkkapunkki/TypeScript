// Implement instances of the 'Product' type
function createElectronicDevice() {
    // TODO: Prompt user for electronic device details (brand and model)
    const brand = prompt("Syötä merkki: ") || "";
    const model = prompt("Syötä malli: ") || "";
    // TODO: return object containing brand and model
    return { brand: brand, model: model, type: "electronic" };
}
function createBook() {
    // TODO: Prompt user for book details (title and author)
    const title = prompt("Syötä kirjan nimi: ") || "";
    const author = prompt("Syötä kirjoittaja: ") || "";
    // TODO: return object containing title and author
    return { title: title, author: author, type: "book" };
}
// Create instances of 'Product'
const electronicProduct = createElectronicDevice();
const bookProduct = createBook();
// Display the details of each product
function displayProductDetails(product) {
    console.log(`Product Type: ${product.type}`);
    if (product.type === "electronic") {
        console.log(`Brand: ${product.brand}`);
        console.log(`Model: ${product.model}`);
    }
    else {
        console.log(`Title: ${product.title}`);
        console.log(`Author: ${product.author}`);
    }
}
console.log("Electronic Device Details:");
displayProductDetails(electronicProduct);
console.log();
console.log("Book Details:");
displayProductDetails(bookProduct);
export {};
