# 🛒 React Product Cart App

A simple React shopping cart application that fetches products from an API and allows users to add and remove items from a cart.

---

## 📌 Features

- Fetches products from Fake Store API
- Displays products in a 4-column grid layout
- Add products to cart
- Prevents duplicate products in cart
- Remove products from cart
- Shows cart count
- Toggle between Products view and Cart view
- Clean UI using CSS Grid and Flexbox

---

## 🛠️ Technologies Used

- React JS
- JavaScript (ES6)
- HTML
- CSS
- Fake Store API

---

## 📂 Project Structure

src/
│── App.js
│── App.css
│── index.css
│── main.jsx

## 🚀 How It Works

### Fetch Products
- Products are fetched from:
https://fakestoreapi.com/products

- Data is stored using `useState` and fetched using `useEffect`.

### Display Products
- Products are displayed in a grid layout.
- Each product card shows:
- Image
- Title
- Price
- Add to Cart button

### Add to Cart
- Clicking **Add to Cart**:
- Checks if the product already exists in the cart
- Shows an alert if already added
- Adds product if not present

### Cart View
- Clicking **Cart** shows the cart items.
- Displays cart count dynamically.

### Remove from Cart
- Clicking **Remove** deletes the product from the cart.
- Cart count updates automatically.

---

## 🎨 Styling

- CSS Grid for product layout
- Flexbox for header and card alignment
- `object-fit: contain` to handle different image sizes
- Styled buttons for better user experience

---

## 🧠 React Concepts Used

- useState
- useEffect
- Conditional rendering
- Event handling
- Array methods: `map`, `filter`, `some`

---

## ▶️ How to Run the Project

1. Clone the repository
 ```bash
 git clone <repository-url>

2. Install dependencies

npm install


3. Start the development server

npm run dev


4. Open the app in browser

http://localhost:5173