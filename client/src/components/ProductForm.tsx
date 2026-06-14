import React, { useState } from 'react';
import { CreateProductInput } from '../types';
import './ProductForm.css';

interface ProductFormProps {
  onSubmit: (data: CreateProductInput) => Promise<void>;
  isLoading?: boolean;
}

const ProductForm: React.FC<ProductFormProps> = ({ onSubmit, isLoading = false }) => {
  const [formData, setFormData] = useState<CreateProductInput>({
    name: '',
    price: 0,
  });
  const [error, setError] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'price' ? parseFloat(value) || 0 : value,
    }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.name.trim()) {
      setError('Product name is required');
      return;
    }

    if (formData.price <= 0) {
      setError('Price must be greater than 0');
      return;
    }

    try {
      await onSubmit(formData);
      setFormData({ name: '', price: 0 });
      setError('');
    } catch (err) {
      setError('Failed to add product. Please try again.');
    }
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h2>Add New Product</h2>
      
      {error && <div className="form-error">{error}</div>}

      <div className="form-group">
        <label htmlFor="name">Product Name *</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter product name"
          disabled={isLoading}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="price">Price ($) *</label>
        <input
          type="number"
          id="price"
          name="price"
          value={formData.price}
          onChange={handleChange}
          placeholder="Enter price"
          step="0.01"
          min="0"
          disabled={isLoading}
          required
        />
      </div>

      <button
        type="submit"
        className="btn btn-primary"
        disabled={isLoading}
      >
        {isLoading ? 'Adding...' : 'Add Product'}
      </button>
    </form>
  );
};

export default ProductForm;
