import React, { useState } from 'react';
import { Product, CreateProductInput } from '../types';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
  onUpdate: (id: string, data: Partial<CreateProductInput>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: product.name,
    price: product.price,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditData((prev) => ({
      ...prev,
      [name]: name === 'price' ? parseFloat(value) || 0 : value,
    }));
  };

  const handleSave = async () => {
    if (!editData.name.trim()) {
      setError('Product name is required');
      return;
    }
    if (editData.price <= 0) {
      setError('Price must be greater than 0');
      return;
    }

    setIsLoading(true);
    try {
      await onUpdate(product._id, editData);
      setIsEditing(false);
      setError('');
    } catch (err) {
      setError('Failed to update product');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete "${product.name}"?`)) {
      setIsLoading(true);
      try {
        await onDelete(product._id);
      } catch (err) {
        setError('Failed to delete product');
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="product-card">
      {isEditing ? (
        <div className="edit-mode">
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={editData.name}
              onChange={handleEditChange}
              disabled={isLoading}
            />
          </div>
          <div className="form-group">
            <label>Price</label>
            <input
              type="number"
              name="price"
              value={editData.price}
              onChange={handleEditChange}
              step="0.01"
              min="0"
              disabled={isLoading}
            />
          </div>
          {error && <div className="error-text">{error}</div>}
          <div className="edit-actions">
            <button
              className="btn btn-save"
              onClick={handleSave}
              disabled={isLoading}
            >
              {isLoading ? 'Saving...' : 'Save'}
            </button>
            <button
              className="btn btn-cancel"
              onClick={() => {
                setIsEditing(false);
                setEditData({ name: product.name, price: product.price });
                setError('');
              }}
              disabled={isLoading}
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="view-mode">
          <div className="product-header">
            <h3 className="product-name">{product.name}</h3>
            <span className="product-price">${product.price.toFixed(2)}</span>
          </div>
          <div className="product-meta">
            <small>ID: {product._id.slice(-8)}</small>
            <small>
              Updated: {new Date(product.updatedAt).toLocaleDateString()}
            </small>
          </div>
          <div className="product-actions">
            <button
              className="btn btn-edit"
              onClick={() => setIsEditing(true)}
              disabled={isLoading}
            >
              Edit
            </button>
            <button
              className="btn btn-delete"
              onClick={handleDelete}
              disabled={isLoading}
            >
              {isLoading ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductCard;
