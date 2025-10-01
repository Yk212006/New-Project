import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  avatar: String  // URL to profile picture
}, { timestamps: true });

export default mongoose.models.User || mongoose.model('User', userSchema);
