import mongoose from 'mongoose';

const resumeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Resume title is required'],
      trim: true,
    },
    pdfUrl: {
      type: String,
      required: [true, 'PDF file URL is required'],
    },
    version: {
      type: String,
      required: [true, 'Version code is required'], // e.g. "v1.0", "v2.0"
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: false,
    },
    downloadCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

const Resume = mongoose.model('Resume', resumeSchema);
export default Resume;
