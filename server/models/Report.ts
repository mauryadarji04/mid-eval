import mongoose, { Document, Schema } from 'mongoose';

export interface IReport extends Document {
  title: string;
  description: string;
  location: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  photos: string[];
  reporterId: mongoose.Types.ObjectId;
  reporterName: string;
  timestamp: Date;
  priority: 'critical' | 'high' | 'medium' | 'low';
  validated: boolean;
  aiScore: number;
  riskFactors: string[];
  status: 'pending' | 'approved' | 'rejected' | 'investigating';
  reviewedBy?: mongoose.Types.ObjectId;
  reviewedAt?: Date;
  reviewNotes?: string;
  satelliteAnalysis?: {
    changeDetected: boolean;
    changeType: string;
    confidence: number;
    analysis: string;
  };
}

const reportSchema = new Schema<IReport>({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  location: {
    type: String,
    required: true,
    trim: true
  },
  coordinates: {
    lat: {
      type: Number,
      required: true
    },
    lng: {
      type: Number,
      required: true
    }
  },
  photos: [{
    type: String
  }],
  reporterId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  reporterName: {
    type: String,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  priority: {
    type: String,
    enum: ['critical', 'high', 'medium', 'low'],
    required: true
  },
  validated: {
    type: Boolean,
    default: false
  },
  aiScore: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  riskFactors: [{
    type: String
  }],
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'investigating'],
    default: 'pending'
  },
  reviewedBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  reviewedAt: {
    type: Date,
    default: null
  },
  reviewNotes: {
    type: String,
    default: null
  },
  satelliteAnalysis: {
    changeDetected: Boolean,
    changeType: String,
    confidence: Number,
    analysis: String
  }
}, {
  timestamps: true
});

reportSchema.index({ priority: 1 });
reportSchema.index({ status: 1 });
reportSchema.index({ timestamp: -1 });
reportSchema.index({ reporterId: 1 });
reportSchema.index({ coordinates: '2dsphere' });

export const Report = mongoose.model<IReport>('Report', reportSchema);