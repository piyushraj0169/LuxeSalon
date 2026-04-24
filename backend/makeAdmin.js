import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const makeAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/salon_booking');
    
    // Replace with the email you want to promote
    const targetEmail = process.argv[2]; 
    if (!targetEmail) {
      console.log("Please provide an email: node makeAdmin.js <email>");
      process.exit(1);
    }
    
    const user = await User.findOne({ email: targetEmail });
    if (!user) {
      console.log(`User not found with email: ${targetEmail}`);
      process.exit(1);
    }

    user.isAdmin = true;
    await user.save();
    console.log(`Successfully promoted ${targetEmail} to Admin!`);
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

makeAdmin();
