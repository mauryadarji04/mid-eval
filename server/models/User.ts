import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  email: string;
  password?: string;
  name: string;
  role: 'community' | 'authority';
  avatar?: string;
  provider: 'local' | 'google' | 'github';
  providerId?: string;
  points: number;
  badge: string;
  reportsSubmitted: number;
  joinDate: Date;
  lastLogin: Date;
  isActive: boolean;
}

const userSchema = new Schema<IUser>({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: function() {
      return this.provider === 'local';
    }
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  role: {
    type: String,
    enum: ['community', 'authority'],
    required: true
  },
  avatar: {
    type: String,
    default: null
  },
  provider: {
    type: String,
    enum: ['local', 'google', 'github'],
    default: 'local'
  },
  providerId: {
    type: String,
    default: null
  },
  points: {
    type: Number,
    default: 0
  },
  badge: {
    type: String,
    default: 'Observer'
  },
  reportsSubmitted: {
    type: Number,
    default: 0
  },
  joinDate: {
    type: Date,
    default: Date.now
  },
  lastLogin: {
    type: Date,
    default: Date.now
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

userSchema.index({ email: 1 });
userSchema.index({ role: 1 });
userSchema.index({ points: -1 });

export const User = mongoose.model<IUser>('User', userSchema);