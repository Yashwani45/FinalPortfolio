import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },
    companyLogo: {
      type: String,
      default: '',
    },
    role: {
      type: String,
      required: [true, 'Role is required'],
      trim: true,
    },
    duration: {
      type: String,
      required: [true, 'Duration is required'], // e.g. "Oct 2025 - Nov 2025"
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Role description is required'],
    },
    technologies: {
      type: [String],
      default: [],
    },
    offerLetterUrl: {
      type: String,
      default: '',
    },
    completionCertificateUrl: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

const Experience = mongoose.model('Experience', experienceSchema);
export default Experience;
