import mongoose from 'mongoose';

const attendeeSchema = new mongoose.Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  avatar: { type: String },
  joinedAt: { type: Date, default: Date.now },
  paymentId: { type: String },
  paymentIds: [{ type: String }],
  amountPaid: { type: Number, default: 0 },
  ticketCount: { type: Number, default: 1 },
});

const joinRequestSchema = new mongoose.Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  avatar: { type: String },
  requestedAt: { type: Date, default: Date.now },
  status: { 
    type: String, 
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  paymentId: { type: String },
  amountPaid: { type: Number, default: 0 },
});

const eventSchema = new mongoose.Schema({
  // Basic info
  name: { type: String, required: true },
  description: { type: String },
  date: { type: String, required: true },
  location: { type: String, required: true },
  
  // Media
  flyerUrl: { type: String },
  
  // Capacity & pricing
  capacity: { type: Number, default: 50 },
  costPerPerson: { type: Number, default: 0 }, // in cents
  
  // Categorization
  category: { 
    type: String, 
    enum: ['party', 'music', 'food', 'sports', 'art', 'tech', 'social', 'other'],
    default: 'other'
  },
  tags: [{ type: String }],
  
  // Privacy
  isPrivate: { type: Boolean, default: false },
  
  // Host info
  hostId: { type: String, required: true },
  hostName: { type: String, required: true },
  hostAvatar: { type: String },
  hostPhone: { type: String },
  
  // Attendees
  attendees: [attendeeSchema],
  joinRequests: [joinRequestSchema],
  
  // Status
  status: { 
    type: String, 
    enum: ['upcoming', 'ongoing', 'completed', 'cancelled'],
    default: 'upcoming'
  },
  
  // Financial
  totalCollected: { type: Number, default: 0 },
  platformFee: { type: Number, default: 0 },
  hostEarnings: { type: Number, default: 0 },
  payoutStatus: { 
    type: String, 
    enum: ['pending', 'processing', 'paid'],
    default: 'pending'
  },
  payoutCompletedAt: { type: Date },
  
  // Timestamps
  publishedAt: { type: Date, default: Date.now },
}, {
  timestamps: true,
});

// Index for search
eventSchema.index({ name: 'text', description: 'text', tags: 'text' });
eventSchema.index({ hostId: 1 });
eventSchema.index({ status: 1 });
eventSchema.index({ category: 1 });
eventSchema.index({ date: 1 });

export const Event = mongoose.model('Event', eventSchema);

