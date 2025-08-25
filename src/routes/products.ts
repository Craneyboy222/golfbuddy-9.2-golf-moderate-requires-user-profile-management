import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateJWT, authorizeRoles } from '../middleware/authMiddleware';
import { createLogger } from '../utils/logger';
import { ProductService } from '../services/ProductService';

const router = express.Router();
const logger = createLogger('ProductRoutes');

// Initialize product service
const productService = new ProductService();

// Error handling middleware
const handleErrors = (fn: Function) => (req: Request, res: Response, next: NextFunction) => {
  Promise.resolve(fn(req, res, next)).catch((error) => {
    logger.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  });
};

// Validate request middleware
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Create a new product
router.post(
  '/',
  authenticateJWT,
  authorizeRoles('admin'),
  body('name').isString().notEmpty(),
  body('description').isString().notEmpty(),
  body('price').isFloat({ gt: 0 }),
  validateRequest,
  handleErrors(async (req: Request, res: Response) => {
    const { name, description, price } = req.body;
    const product = await productService.createProduct({ name, description, price });
    res.status(201).json(product);
  })
);

// Get product by ID
router.get(
  '/:id',
  authenticateJWT,
  param('id').isInt(),
  validateRequest,
  handleErrors(async (req: Request, res: Response) => {
    const productId = parseInt(req.params.id, 10);
    const product = await productService.getProductById(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.status(200).json(product);
  })
);

// Update product by ID
router.put(
  '/:id',
  authenticateJWT,
  authorizeRoles('admin'),
  param('id').isInt(),
  body('name').optional().isString().notEmpty(),
  body('description').optional().isString().notEmpty(),
  body('price').optional().isFloat({ gt: 0 }),
  validateRequest,
  handleErrors(async (req: Request, res: Response) => {
    const productId = parseInt(req.params.id, 10);
    const { name, description, price } = req.body;
    const updatedProduct = await productService.updateProduct(productId, { name, description, price });
    if (!updatedProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.status(200).json(updatedProduct);
  })
);

// Delete product by ID
router.delete(
  '/:id',
  authenticateJWT,
  authorizeRoles('admin'),
  param('id').isInt(),
  validateRequest,
  handleErrors(async (req: Request, res: Response) => {
    const productId = parseInt(req.params.id, 10);
    const success = await productService.deleteProduct(productId);
    if (!success) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.status(204).send();
  })
);

export default router;
