import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: 2,
    maxlength: 100
  },

  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/\S+@\S+\.\S+/, 'Please provide a valid email address']
  },

  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 8,
    select: false // prevent returning password in queries
  },

  status: {
    type: String,
    enum: ['active', 'inactive', 'banned'],
    default: 'active'
  },

  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },

  preferences: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'UserPreferences'
  },

  passwordChangedAt: Date,
  passwordResetToken: String,
  passwordResetExpires: Date

}, {
  timestamps: true
});


// 🔐 Pre-save hook to hash password
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();

  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  this.passwordChangedAt = Date.now() - 1000; // Helps invalidate old JWTs
  next();
});


// 🔐 Method to compare plain text password to hashed one
userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};


// ✅ Create and export the model
const User = mongoose.model('User', userSchema);
export default User;


