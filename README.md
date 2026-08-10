# 🛒 Amazon Clone

A responsive and interactive **Amazon Clone** built using **HTML, CSS, and JavaScript**.

This project recreates several core e-commerce features such as product browsing, product search, cart management, checkout, order placement, order history, and order tracking.

The project was built to strengthen my understanding of **JavaScript, DOM manipulation, JavaScript modules, Local Storage, responsive web design, and unit testing with Jasmine**.

---

## 🚀 Features

- 🔍 Product search
- 🛍️ Product browsing
- 🛒 Add products to cart
- ❌ Remove products from cart
- ➕ Update product quantity
- 💰 Automatic cart total calculation
- 💳 Checkout and payment summary
- 🚚 Multiple delivery options
- 📦 Place orders
- 📋 View previous orders
- 🚛 Track orders and delivery progress
- 💾 Store cart and order data using Local Storage
- 📱 Responsive design
- 🧪 Jasmine unit testing
- ⚡ Interactive user interface

---

## 📸 Screenshots

### 🏠 Home Page

![Amazon Clone Home Page](screenshots/home.png)

### 🛒 Checkout Page

![Checkout Page](screenshots/checkout.png)

### 📦 Orders Page

![Orders Page](screenshots/orders.png)

### 🚚 Order Tracking

![Order Tracking Page](screenshots/tracking.png)

---

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application logic and interactivity |
| JavaScript Modules | Organizing application code |
| Local Storage | Persisting cart and order data |
| Jasmine | Unit testing |

---

## 📄 Pages

### 🏠 Amazon Home Page

The main shopping page where users can:

- Browse products
- Search for products
- View product information
- Add products to their cart
- View the current cart quantity

### 🛒 Checkout Page

The checkout page allows users to:

- View products in their cart
- Change product quantities
- Remove products
- Select delivery options
- View payment summary
- Calculate the final order total
- Place an order

### 📦 Orders Page

Displays previously placed orders and their information.

Users can view:

- Ordered products
- Order date
- Order total
- Delivery information
- Tracking options

### 🚚 Tracking Page

Allows users to track their orders and view the delivery progress.

The tracking page displays the current status and estimated delivery progress of an order.

---

## 💾 Data Management

The project uses **JavaScript modules** to separate data and application functionality.

Important data modules include:

- `products.js` — Product information
- `cart.js` — Cart management
- `orders.js` — Order information
- `deliveryOptions.js` — Delivery options
- `money.js` — Currency formatting

**Local Storage** is used to save important application data so that cart and order information can persist after refreshing the page.

---

## 🧪 Testing

This project uses **Jasmine** for JavaScript unit testing.

Tests are used to verify important functionality such as:

- Adding products to the cart
- Removing products from the cart
- Updating product quantities
- Calculating cart totals
- Rendering the order summary
- Delivery options
- Order functionality

The tests are located inside the:


tests/ directory.

---

## 📱 Responsive Design

The website is designed to work across different screen sizes, including:

💻 Desktop
📱 Mobile
📟 Tablet

The layout adapts to different screen sizes using responsive CSS.

---

## 📂 Project Structure

```text

JAVASCRIPT-AMAZON-PROJECT/
│
├── backend/
│   └── products.json
│
├── data/
│   ├── backend-practice.js
│   ├── cart.js
│   ├── cart-class.js
│   ├── cart-oop.js
│   ├── deliveryOptions.js
│   ├── orders.js
│   └── products.js
│
├── images/
│   ├── icons/
│   ├── products/
│   ├── ratings/
│   ├── amazon-logo.png
│   ├── amazon-logo-white.png
│   ├── amazon-mobile-logo.png
│   ├── amazon-mobile-logo-white.png
│   ├── appliance-instructions.png
│   ├── appliance-warranty.png
│   └── clothing-size-chart.png
│
├── scripts/
│   ├── checkout/
│   │   ├── checkoutHeader.js
│   │   ├── orderSummary.js
│   │   └── paymentSummary.js
│   │
│   ├── utils/
│   │   └── money.js
│   │
│   ├── amazon.js
│   ├── checkout.js
│   ├── orders.js
│   └── tracking.js
│
├── styles/
│   ├── pages/
│   └── shared/
│
├── screenshots/          
│   ├── home.png
│   ├── checkout.png
│   ├── orders.png
│   └── tracking.png
│
├── tests/
│
├── amazon.html
├── checkout.html
├── orders.html
└── tracking.html

```

Note: cart-class.js, cart-oop.js, backend-practice.js, and other practice files were used during the learning/development process and may not be part of the final application flow.

---

## 🎯 What I Learned

Through this project, I gained practical experience with:

JavaScript fundamentals
DOM manipulation
Event handling
JavaScript ES6 modules
Importing and exporting modules
Arrays and objects
Object-oriented programming concepts
Local Storage
Working with JSON data
Date and time calculations
Building reusable functions
Dynamic HTML rendering
Responsive web design
Unit testing with Jasmine
Organizing a larger JavaScript project

---

## ▶️ How to Run the Project
1. Clone the repository
```text git clone https://github.com/shivambhosale13/Amazon-Clone ```

2. Open the project

Open the project folder in Visual Studio Code.

3. Start a local development server

You can use the Live Server extension in VS Code.

Open:

amazon.html

using Live Server.

4. Explore the application

You can navigate through:

Amazon → Checkout → Orders → Tracking

## 🧪 Running Tests

Open the Jasmine test runner included in the project and run the available test suites.

The tests are located in:


tests/

---

## ⚠️ Disclaimer

This project is created for educational and portfolio purposes.

It is not affiliated with, sponsored by, or endorsed by Amazon.

---

## 👨‍💻 Author
Shivam Bhosale

B.Sc. Computer Science Student

Built as a learning project to improve my JavaScript and web development skills.

⭐ If you found this project interesting, consider giving the repository a star!
