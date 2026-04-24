import express from 'express';
import { protect } from '../middlewares/authMiddleware.js';
import { admin } from '../middlewares/adminMiddleware.js';
import { getDashboardMetrics, getAllUsers, confirmBooking } from '../controllers/adminController.js';

const router = express.Router();

router.get('/metrics', protect, admin, getDashboardMetrics);
router.get('/users', protect, admin, getAllUsers);
router.put('/bookings/:id/confirm', protect, admin, confirmBooking);

export default router;
