import { Router } from 'express';
import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from '../controllers/productController';

const router = Router();

// CRUD Routes
router.post('/products', createProduct);           // Create a product
router.get('/products', getAllProducts);            // Get all products
router.get('/products/:id', getProductById);       // Get a single product
router.put('/products/:id', updateProduct);        // Update a product
router.delete('/products/:id', deleteProduct);     // Delete a product

export default router;
