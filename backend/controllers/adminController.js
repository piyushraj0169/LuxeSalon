import Booking from '../models/Booking.js';
import User from '../models/User.js';
import { sendConfirmationEmail } from '../utils/sendEmail.js';

export const getDashboardMetrics = async (req, res) => {
  try {
    const totalBookings = await Booking.countDocuments();
    const activeUsers = await User.countDocuments();
    
    const today = new Date().toISOString().split('T')[0];
    const todayBookings = await Booking.countDocuments({ date: today });
    
    // Calculate simple total revenue based on completed status
    const completedBookings = await Booking.find({ status: 'completed' }).populate('service');
    const totalRevenue = completedBookings.reduce((acc, curr) => acc + (curr.service?.price || 0), 0);

    // Group bookings by date for recharts (last 7 days approx for demo)
    const bookingsByDate = await Booking.aggregate([
      { $group: { _id: "$date", count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
      { $limit: 10 }
    ]);

    res.json({
      totalBookings,
      totalRevenue,
      activeUsers,
      todayBookings,
      chartData: bookingsByDate.map(x => ({ date: x._id, count: x.count }))
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching metrics' });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).select('-password');
    // For each user, attach total bookings (simplified for demo)
    const userProfiles = await Promise.all(users.map(async u => {
      const bookingsCount = await Booking.countDocuments({ user: u._id });
      return { ...u._doc, totalBookings: bookingsCount };
    }));
    res.json(userProfiles);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users' });
  }
};

// Admin approves/confirms booking
export const confirmBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('user').populate('service');
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    booking.status = 'confirmed';
    await booking.save();

    // Trigger Email if the booking is linked to a user with an email
    if (booking.user && booking.user.email) {
      await sendConfirmationEmail(booking.user.email, {
        serviceName: booking.service?.name,
        date: booking.date,
        timeSlot: booking.timeSlot
      });
    }

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: 'Error confirming booking' });
  }
};
