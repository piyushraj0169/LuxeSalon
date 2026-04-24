import Booking from '../models/Booking.js';

export const getBookings = async (req, res) => {
  try {
    const { date } = req.query; 
    let query = {};
    if (date) query.date = date;
    const bookings = await Booking.find(query).populate('service');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching bookings' });
  }
};

// Protected route for Dashboard
export const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).populate('service').sort({ date: 1, timeSlot: 1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user bookings' });
  }
};

export const createBooking = async (req, res) => {
  try {
    const { name, phone, service, date, timeSlot, user } = req.body;

    const existing = await Booking.findOne({ date, timeSlot });
    if (existing) {
      return res.status(400).json({ message: 'Time slot is already booked for this date.' });
    }

    const booking = new Booking({ name, phone, service, date, timeSlot, user });
    await booking.save();
    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: 'Error creating booking' });
  }
};

export const updateBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    
    // Ensure the booking belongs to the logged-in user
    if (booking.user && booking.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to update this booking' });
    }

    const { date, timeSlot, status } = req.body;
    
    // Check for double booking if date/time changed
    if (date || timeSlot) {
      const targetDate = date || booking.date;
      const targetTime = timeSlot || booking.timeSlot;
      const existing = await Booking.findOne({ date: targetDate, timeSlot: targetTime, _id: { $ne: booking._id } });
      if (existing) return res.status(400).json({ message: 'Time slot is already booked.' });
    }

    if (date) booking.date = date;
    if (timeSlot) booking.timeSlot = timeSlot;
    if (status) booking.status = status;

    const updatedBooking = await booking.save();
    const populated = await Booking.findById(updatedBooking._id).populate('service');
    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: 'Error updating booking' });
  }
};

export const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    if (booking.user && booking.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to delete this booking' });
    }

    await Booking.deleteOne({ _id: booking._id });
    res.json({ message: 'Booking removed' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting booking' });
  }
};
