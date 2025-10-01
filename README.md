# KartikShop - Ecommerce Website

A modern, responsive ecommerce website built with Angular, TypeScript, HTML, and CSS.

## Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Product Categories**: Electronics, Clothing, Sports, and Home categories
- **Shopping Cart**: Add to cart, view cart, update quantities, and remove items
- **Product Filtering**: Filter products by category
- **Modern UI**: Clean and intuitive user interface
- **TypeScript**: Fully typed for better development experience

## Components

- **Header Component**: Navigation, search, and cart button
- **Hero Section**: Welcome banner with call-to-action
- **Categories Component**: Display product categories
- **Product List Component**: Show products with filtering
- **Cart Modal Component**: Shopping cart functionality
- **Footer Component**: Contact information and links

## Services

- **Cart Service**: Manages shopping cart state and operations
- **Product Service**: Handles product data and filtering

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open your browser and navigate to `http://localhost:4200`

## Build

Run `npm run build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Technologies Used

- Angular 17
- TypeScript
- HTML5
- CSS3
- RxJS for reactive programming

## Project Structure

```
src/
├── app/
│   ├── components/          # All UI components
│   ├── services/           # Business logic services
│   ├── app.component.*     # Root component
│   └── app.module.ts       # App module
├── assets/                 # Static assets
├── index.html             # Main HTML file
├── main.ts               # Application entry point
└── styles.css           # Global styles
```

## Features Overview

### Shopping Cart
- Add products to cart
- View cart contents in modal
- Update item quantities
- Remove items from cart
- Calculate total price
- Responsive cart interface

### Product Management
- Display products in grid layout
- Filter by categories
- Responsive product cards
- Product details display

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Optimized for all screen sizes
- Touch-friendly interface

## License

This project is licensed under the MIT License.