import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Service from './models/Service.js';
import Product from './models/Product.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/salon_booking';

const seedDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to DB for seeding');

    // Create Services
    await Service.deleteMany({});
    await Service.insertMany([
      { name: 'Basic Cut & Style', category: 'Basic', duration: 45, price: 50, description: 'Basic grooming', features: ['Haircut', 'Wash', 'Basic Styling'] },
      { name: 'Pro Makeover', category: 'Pro', duration: 90, price: 120, description: 'Pro grooming', features: ['Advanced Haircut', 'Coloring', 'Deep Conditioning', 'Styling'] },
      { name: 'VIP Luxury Treatment', category: 'VIP', duration: 150, price: 250, description: 'VIP grooming', features: ['Premium Haircut', 'Coloring', 'Keratin Treatment', 'Facial & Spa', 'Priority Booking'] }
    ]);
    console.log('Services seeded');

    // Create Products
    await Product.deleteMany({});
    await Product.insertMany([
      { name: 'Luxe Argan Oil', price: 35, description: 'Premium hair oil for smooth, silky hair.', imageUrl: 'https://images.unsplash.com/photo-1598440947619-2ce6fff7ce05?auto=format&fit=crop&w=400&q=80' },
      { name: 'Volume Boost Shampoo', price: 25, description: 'Sulfate-free formulation for maximum volume.', imageUrl: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=400&q=80' },
      { name: 'Revitalizing Hair Mask', price: 40, description: 'Deep conditions & repairs damaged hair.', imageUrl: 'https://images.unsplash.com/photo-1608248593842-8021c6ba4e73?auto=format&fit=crop&w=400&q=80' },
      { name: 'Styling Pomade', price: 20, description: 'Strong hold grooming & styling product.', imageUrl: 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?auto=format&fit=crop&w=400&q=80' },
    ]);
    console.log('Products seeded');

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDB();
