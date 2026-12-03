// 1. Create a JavaScript product object

const product = {
    id: "P01",
    name: "Wireless Headphones",
    price: 3500,
    category: "Electronics"
};


// 2. Display the original JavaScript object

document.getElementById("originalProduct").innerHTML = `
    <strong>Product ID:</strong> ${product.id}<br>
    <strong>Product Name:</strong> ${product.name}<br>
    <strong>Price:</strong> Rs. ${product.price}<br>
    <strong>Category:</strong> ${product.category}
`;


// 3. Convert JavaScript object into JSON string

const jsonString = JSON.stringify(product, null, 4);


// 4. Display the JSON string on webpage

document.getElementById("jsonOutput").textContent = jsonString;


// 5. Convert JSON string back into JavaScript object

const parsedProduct = JSON.parse(jsonString);


// 6. Display parsed product information

function displayParsedProduct() {
    document.getElementById("parsedProduct").innerHTML = `
        <strong>Product ID:</strong> ${parsedProduct.id}<br>
        <strong>Product Name:</strong> ${parsedProduct.name}<br>
        <strong>Price:</strong> Rs. ${parsedProduct.price}<br>
        <strong>Category:</strong> ${parsedProduct.category}
    `;
}

displayParsedProduct();


// 7. Modify the product price and display updated output

function updatePrice() {

    parsedProduct.price = parsedProduct.price + 500;

    document.getElementById("updatedProduct").innerHTML = `
        <strong>Product ID:</strong> ${parsedProduct.id}<br>
        <strong>Product Name:</strong> ${parsedProduct.name}<br>
        <strong>Updated Price:</strong> Rs. ${parsedProduct.price}<br>
        <strong>Category:</strong> ${parsedProduct.category}
    `;

}