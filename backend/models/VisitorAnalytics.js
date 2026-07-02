import mongoose from 'mongoose';

const visitorAnalyticsSchema = new mongoose.Schema(
  {
    ipHash: {
      type: String,
      required: true,
      index: true,
    },
    userAgent: {
      type: String,
      default: '',
    },
    path: {
      type: String,
      required: true,
    },
    date: {
      type: String, // format YYYY-MM-DD
      required: true,
      index: true,
    },
    country: {
      type: String,
      default: 'Unknown',
    },
    deviceType: {
      type: String, // Mobile, Tablet, Desktop
      default: 'Desktop',
    },
  },
  { timestamps: true }
);

const VisitorAnalytics = mongoose.model('VisitorAnalytics', visitorAnalyticsSchema);
export default VisitorAnalytics;
