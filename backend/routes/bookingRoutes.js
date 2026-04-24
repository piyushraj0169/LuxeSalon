import express from 'express';
import { getBookings, createBooking, getUserBookings, updateBooking, deleteBooking } from '../controllers/bookingController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getBookings)
  .post(protect, createBooking);

router.route('/my-bookings')
  .get(protect, getUserBookings);

router.route('/:id')
  .put(protect, updateBooking)
  .delete(protect, deleteBooking);

export default router;
