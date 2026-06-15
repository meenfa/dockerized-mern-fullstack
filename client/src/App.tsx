import { useEffect, useState } from 'react';
import './App.css';
import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';
import { Product, CreateProductInput } from './types';
import {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from './services/api';

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [isCreating, setIsCreating] = useState(false);

  // Fetch products on component mount
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setIsLoading(true);
    setError('');
    try {
      const data = await getAllProducts();
      setProducts(data);
    } catch (err) {
      setError('Failed to fetch products. Make sure the API server is running on port 5000.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddProduct = async (data: CreateProductInput) => {
    setIsCreating(true);
    try {
      const newProduct = await createProduct(data);
      setProducts((prev) => [newProduct, ...prev]);
    } catch (err) {
      throw err;
    } finally {
      setIsCreating(false);
    }
  };

  const handleUpdateProduct = async (id: string, data: Partial<CreateProductInput>) => {
    try {
      const updatedProduct = await updateProduct(id, data);
      setProducts((prev) =>
        prev.map((p) => (p._id === id ? updatedProduct : p))
      );
    } catch (err) {
      throw err;
    }
  };

  const handleDeleteProduct = async (id: string) => {
    try {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      throw err;
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>Product Manager</h1>
          <p>Simple MERN Stack Application</p>
        </div>
      </header>

      <main className="app-main">
        <div className="form-section">
          {error && (
            <div className="app-error">
              <strong>Error:</strong> {error}
              <button onClick={fetchProducts} className="retry-btn">
                Retry
              </button>
            </div>
          )}
          <ProductForm onSubmit={handleAddProduct} isLoading={isCreating} />
        </div>

        <div className="products-section">
          <ProductList
            products={products}
            onUpdate={handleUpdateProduct}
            onDelete={handleDeleteProduct}
            isLoading={isLoading}
          />
        </div>
      </main>

      {/* <footer className="app-footer">
        <p>MERN Stack - React + Express + MongoDB</p>
      </footer> */}
    </div>
  );
}

export default App;
