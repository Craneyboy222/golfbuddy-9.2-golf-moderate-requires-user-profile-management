import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateUser, authorizeRole } from '../middlewares/auth';
import { createOrder, getOrder, updateOrder, deleteOrder, listOrders } from '../controllers/orderController';
import { OrderStatus } from '../models/order';
import { logError } from '../utils/logger';

const router = express.Router();

// Middleware for validating order ID
const validateOrderId = [
    param('id').isUUID().withMessage('Invalid order ID format'),
    (req: Request, res: Response, next: NextFunction) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    }
];

// Middleware for validating order creation
const validateOrderCreation = [
    body('productId').isUUID().withMessage('Invalid product ID format'),
    body('quantity').isInt({ gt: 0 }).withMessage('Quantity must be greater than zero'),
    body('status').isIn(Object.values(OrderStatus)).withMessage('Invalid order status'),
    (req: Request, res: Response, next: NextFunction) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    }
];

// Route to create a new order
router.post('/', authenticateUser, authorizeRole(['user', 'admin']), validateOrderCreation, async (req: Request, res: Response) => {
    try {
        const order = await createOrder(req.body, req.user.id);
        res.status(201).json(order);
    } catch (error) {
        logError('Order Creation Failed', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Route to get an order by ID
router.get('/:id', authenticateUser, validateOrderId, async (req: Request, res: Response) => {
    try {
        const order = await getOrder(req.params.id, req.user.id);
        if (!order) {
            return res.status(404).json({ error: 'Order not found' });
        }
        res.json(order);
    } catch (error) {
        logError('Get Order Failed', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Route to update an order by ID
router.put('/:id', authenticateUser, authorizeRole(['admin']), validateOrderId, validateOrderCreation, async (req: Request, res: Response) => {
    try {
        const order = await updateOrder(req.params.id, req.body, req.user.id);
        if (!order) {
            return res.status(404).json({ error: 'Order not found' });
        }
        res.json(order);
    } catch (error) {
        logError('Update Order Failed', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Route to delete an order by ID
router.delete('/:id', authenticateUser, authorizeRole(['admin']), validateOrderId, async (req: Request, res: Response) => {
    try {
        const success = await deleteOrder(req.params.id, req.user.id);
        if (!success) {
            return res.status(404).json({ error: 'Order not found' });
        }
        res.status(204).send();
    } catch (error) {
        logError('Delete Order Failed', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Route to list all orders
router.get('/', authenticateUser, authorizeRole(['admin']), async (req: Request, res: Response) => {
    try {
        const orders = await listOrders(req.user.id);
        res.json(orders);
    } catch (error) {
        logError('List Orders Failed', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

export default router;
