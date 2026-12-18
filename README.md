# ShopEase — React E-commerce Demo

A responsive React shopping-store frontend built with Vite.

## Features
- Responsive modern storefront
- Product search and category filters
- Sort by price
- Add products to shopping bag
- Increase/decrease quantity and remove items
- Wishlist toggle
- Cart subtotal
- Newsletter form feedback
- Demo checkout message

## Requirements
- Node.js (LTS recommended)
- npm

## Run locally
1. Extract `react-ecommerce-store.zip`.
2. Open the extracted folder in VS Code.
3. Open the terminal in that folder.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed in the terminal (usually `http://localhost:5173`).

## Create a production build

```bash
npm run build
```

## Notes
This is a frontend demo. Checkout does not process payments or create real orders. Product data is stored locally in `src/App.jsx`. Google Fonts are loaded online; the app otherwise uses local React/CSS assets.
