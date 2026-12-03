// 1. Create an array of product objects

const products = [

    {
        id: "P01",
        name: "Wireless Mouse",
        category: "Electronics",
        price: 1800,
        stock: 12
    },

    {
        id: "P02",
        name: "Mechanical Keyboard",
        category: "Electronics",
        price: 6500,
        stock: 0
    },

    {
        id: "P03",
        name: "Notebook Set",
        category: "Stationery",
        price: 450,
        stock: 25
    },

    {
        id: "P04",
        name: "Water Bottle",
        category: "Accessories",
        price: 1200,
        stock: 8
    },

    {
        id: "P05",
        name: "USB Flash Drive",
        category: "Electronics",
        price: 2200,
        stock: 0
    }

];


// 2. Get HTML elements

const tableBody = document.getElementById("productTableBody");
const searchInput = document.getElementById("searchInput");
const totalProducts = document.getElementById("totalProducts");
const noProducts = document.getElementById("noProducts");
const showingProducts = document.getElementById("showingProducts");


// 3. Display total number of products

totalProducts.textContent = products.length;


// 4. Function to display products dynamically

function displayProducts(productList) {

    // Clear previous table records

    tableBody.innerHTML = "";

    // Loop through the product array

    productList.forEach(function(product) {

        // Create a new table row

        const row = document.createElement("tr");

        // Highlight products with zero stock

        if (product.stock === 0) {
            row.classList.add("zero-stock");
        }

        // Create table cells

        row.innerHTML = `
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>Rs. ${product.price.toLocaleString("en-PK")}</td>
            <td>
                ${product.stock === 0
                    ? '<span class="out-of-stock">Out of Stock</span>'
                    : product.stock}
            </td>
        `;

        // Add row to the table

        tableBody.appendChild(row);

    });

    // Display message when no product is found

    if (productList.length === 0) {
        noProducts.style.display = "block";
    } else {
        noProducts.style.display = "none";
    }

    // Display number of matching products

    showingProducts.textContent =
        "Products Currently Displayed: " + productList.length;
}


// 5. Search products by name

searchInput.addEventListener("input", function() {

    const searchValue = searchInput.value.toLowerCase().trim();

    const filteredProducts = products.filter(function(product) {

        return product.name.toLowerCase().includes(searchValue);

    });

    // Display filtered products

    displayProducts(filteredProducts);

});


// 6. Display all products when webpage loads

displayProducts(products);