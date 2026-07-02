import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Skill name is required'],
      unique: true,
      trim: true,
    },
    category: {
      type: String,
      enum: ['Frontend', 'Backend', 'Programming Languages', 'Databases', 'Tools', 'Technologies'],
      required: [true, 'Category is required'],
    },
    proficiency: {
      type: Number,
      required: [true, 'Proficiency is required'],
      min: 0,
      max: 100,
    },
    icon: {
      type: String,
      default: '',
    },
    projectCount: {
      type: Number,
      default: 0,
    },
    displayOrder: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

const Skill = mongoose.model('Skill', skillSchema);
export default Skill;
