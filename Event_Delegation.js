// Step 1: Select parent container
let productlist1 = document.querySelector("#productlist");

// Step 2: Add Event Delegation (parent handles clicks)
productlist1.addEventListener("click",(event)=> {

    if (event.target.classList.contains("cartbtn")) {
        console.log("Product added to cart");
    }                          //event.target = the actual element that was clicked.

});

// Step 3: Dynamically create a new product

let newProduct = document.createElement("div");
newProduct.className="product";
newProduct.innerHTML = '<button class="cartbtn">Add to Cart 3</button>';

// Step 4: Append it to parent
productlist1.appendChild(newProduct);

