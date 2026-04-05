document.addEventListener("DOMContentLoaded", () => {
  const product = [
    { id: 1, Name: "Product 1", price: 299.99 },
    { id: 2, Name: "Product 2", price: 199.99 },
    { id: 3, Name: "Product 3", price: 699.99 },
  ];
  const cart = [];

  const product_list = document.getElementById("product_list");
  const cart_items = document.getElementById("cart-items");
  const emptycard = document.getElementById("empty-cart");
  const cart_total = document.getElementById("cart-total");
  const totalpricedisplat = document.getElementById("total-price");
  const checkoutbutton = document.getElementById("checkout-btn");

  product.forEach((product) => {
    const productDiv = document.createElement("div");
    productDiv.classList.add("product");
    productDiv.innerHTML = `
    <span>${product.Name} - $${product.price.toFixed()}</span>
    <button data-id = "${product.id}"> Add to cart</button>`;
    product_list.appendChild(productDiv);
  });
  product_list.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      const productID = parseInt(e.target.getAttribute("data-id"));
      const products = product.find((p) => p.id === productID);
      addtocart(products);
    }
  });

  function addtocart(product) {
    cart.push(product);
    renderCart();
  }
  function renderCart() {
    cart_items.innerHTML = "";
    let toal_price = 0;
    if (cart.length > 0) {
      emptycard.classList.add("hidden");
      cart_total.classList.remove("hidden");
      cart.forEach((item, index) => {
        toal_price += item.price;
        const cart_item = document.createElement("div");
        cart_item.innerHTML = `
        ${item.Name} - $${item.price.toFixed(2)}`;
        cart_items.appendChild(cart_item);
        totalpricedisplat.textContent = `${toal_price.toFixed(2)}`;
      });
    } else {
      emptycard.classList.remove("hidden");
    }
  }

  checkoutbutton.addEventListener("click", () => {
    cart.length = 0;
    alert("Checkout Successfully");
    totalpricedisplat.textContent = "$0.00";
  });
});
