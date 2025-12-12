import mongoose from 'mongoose';

const { Schema } = mongoose;

const roles = ['user', 'admin', 'moderator']; // Add or modify as needed

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
      select: false, // don’t return password in queries by default
    },

    role: {
      type: String,
      enum: roles,
      default: 'user',
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    refreshToken: {
      type: String, // optional: only if you're storing it server-side
      select: false,
    },
  },
  {
    timestamps: true,
  },
);

export const User = mongoose.model('User', userSchema);
