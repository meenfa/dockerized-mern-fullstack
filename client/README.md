# MERN Stack - React Vite Client

A modern React + Vite frontend for managing products with a MERN stack backend API.

## Features

✅ Modern UI with gradient design
✅ Full CRUD operations (Create, Read, Update, Delete)
✅ Real-time data fetching from Express API
✅ Form validation
✅ Error handling
✅ Responsive design
✅ Built with React + TypeScript + Vite

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend API running on `http://localhost:5000`

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the App

### Development Mode
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── ProductForm.tsx      # Form to add new products
│   ├── ProductCard.tsx      # Individual product display
│   ├── ProductList.tsx      # List of products
│   ├── *.css               # Component styles
├── services/
│   └── api.ts              # API calls to backend
├── types/
│   └── index.ts            # TypeScript interfaces
├── App.tsx                 # Main app component
├── App.css                 # App styles
├── main.tsx                # React entry point
└── index.css               # Global styles
```

## API Integration

The client connects to the backend API with the following endpoints:

- `POST /api/products` - Create a product
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get a single product
- `PUT /api/products/:id` - Update a product
- `DELETE /api/products/:id` - Delete a product

## Configuration

The API base URL is configured in `vite.config.ts` with a proxy:

```typescript
proxy: {
  '/api': {
    target: 'http://localhost:5000',
    changeOrigin: true,
  },
}
```

## Technologies Used

- **React 18** - UI library
- **Vite 5** - Build tool
- **TypeScript** - Type safety
- **Axios** - HTTP client
- **CSS3** - Styling with gradients and animations

## Features Explained

### Add Product
- Fill in the product name and price
- Click "Add Product" to submit
- Form validation ensures valid input

### View Products
- All products are displayed in a grid
- Shows product name, price, ID, and last updated date
- Sorted by newest first

### Edit Product
- Click "Edit" on any product card
- Modify the name or price
- Click "Save" to update or "Cancel" to discard changes

### Delete Product
- Click "Delete" on any product card
- Confirm the deletion
- Product is removed from the list

## Error Handling

- Network errors are caught and displayed to the user
- Form validation prevents invalid submissions
- API errors show helpful error messages
- Retry button available when API is unavailable

## Responsive Design

- Mobile-first approach
- Adapts to different screen sizes
- Grid layout changes based on viewport width

## Development Tips

1. Make sure the backend server is running on port 5000
2. Check browser console for API errors
3. Use the Network tab in DevTools to inspect API calls
4. Component styles are modular in separate CSS files

## License

ISC
