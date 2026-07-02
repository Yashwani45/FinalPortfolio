import Experience from '../models/Experience.js';

// @desc    Get all experiences
// @route   GET /api/experiences
// @access  Public
export const getExperiences = async (req, res) => {
  try {
    const experiences = await Experience.find({}).sort({ createdAt: -1 });
    return res.status(200).json({ experiences });
  } catch (error) {
    return res.status(500).json({ message: 'Error retrieving experiences', error: error.message });
  }
};

// @desc    Create an experience
// @route   POST /api/experiences
// @access  Private/Admin
export const createExperience = async (req, res) => {
  try {
    const experienceData = { ...req.body };
    if (typeof experienceData.technologies === 'string') {
      try {
        experienceData.technologies = JSON.parse(experienceData.technologies);
      } catch (e) {
        experienceData.technologies = experienceData.technologies.split(',').map(s => s.trim());
      }
    }
    const experience = await Experience.create(experienceData);
    return res.status(201).json({ message: 'Experience added successfully', experience });
  } catch (error) {
    return res.status(400).json({ message: 'Error creating experience', error: error.message });
  }
};

// @desc    Update an experience
// @route   PUT /api/experiences/:id
// @access  Private/Admin
export const updateExperience = async (req, res) => {
  try {
    const experienceData = { ...req.body };
    if (typeof experienceData.technologies === 'string') {
      try {
        experienceData.technologies = JSON.parse(experienceData.technologies);
      } catch (e) {
        experienceData.technologies = experienceData.technologies.split(',').map(s => s.trim());
      }
    }
    const experience = await Experience.findByIdAndUpdate(req.params.id, experienceData, {
      new: true,
      runValidators: true,
    });
    if (!experience) {
      return res.status(404).json({ message: 'Experience not found' });
    }
    return res.status(200).json({ message: 'Experience updated successfully', experience });
  } catch (error) {
    return res.status(400).json({ message: 'Error updating experience', error: error.message });
  }
};

// @desc    Delete an experience
// @route   DELETE /api/experiences/:id
// @access  Private/Admin
export const deleteExperience = async (req, res) => {
  try {
    const experience = await Experience.findByIdAndDelete(req.params.id);
    if (!experience) {
      return res.status(404).json({ message: 'Experience not found' });
    }
    return res.status(200).json({ message: 'Experience deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Error deleting experience', error: error.message });
  }
};
