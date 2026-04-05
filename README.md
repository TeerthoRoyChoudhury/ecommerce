# 🛒 Shopping Cart App

A lightweight, vanilla JavaScript e-commerce cart with no dependencies. Browse products, add them to your cart, and checkout — all in the browser.

---

## Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 |
| Styling | CSS3 |
| Logic | Vanilla JavaScript (ES6+) |
| Dependencies | None |

---

## Features

- **Dynamic product rendering** — Products are injected into the DOM from a JS array, no hardcoded HTML needed.
- **Add to cart** — Click any product button to push it into the live cart.
- **Real-time total** — Cart total recalculates on every update.
- **Empty state handling** — The cart gracefully shows/hides based on item count.
- **One-click checkout** — Clears the cart and resets the total on confirmation.

---

## Project Structure
shopping-cart/
├── index.html   # Page structure and DOM entry points
├── script.js    # All cart logic and DOM manipulation
└── style.css    # Styling and hidden/visible state classes

---

## Getting Started
```bash
git clone https://github.com/TeerthoRoyChoudhury/ecommerce
cd ecommerce
open index.html
```

> No build step required. Just open `index.html` in any browser.

---

## How It Works

1. Products are defined as an array of objects in `script.js`
2. On page load, product cards are rendered dynamically into `#product_list`
3. Clicking "Add to cart" pushes the item into the `cart` array and re-renders the cart
4. The total price updates live on every cart change
5. Checkout clears the cart and resets the display

---

## Possible Improvements

- [ ] Quantity controls per item
- [ ] Remove item button
- [ ] LocalStorage persistence
- [ ] Product images
- [ ] Discount / promo codes

---
