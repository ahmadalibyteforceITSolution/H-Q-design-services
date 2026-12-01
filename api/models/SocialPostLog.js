import mongoose from 'mongoose';

const SocialPostLogSchema = new mongoose.Schema({
  slug: {
    type: String,
    required: true,
    trim: true,
  },
  platform: {
    type: String,
    enum: ['facebook', 'pinterest'],
    required: true,
  },
  externalPostId: {
    type: String,
    default: '',
  },
  publishedAt: {
    type: Date,
    default: Date.now,
  },
});

SocialPostLogSchema.index({ slug: 1, platform: 1 }, { unique: true });

export default mongoose.models.SocialPostLog || mongoose.model('SocialPostLog', SocialPostLogSchema);
