import Achievement from '../models/Achievement.js';

// @desc    Get all achievements
// @route   GET /api/achievements
// @access  Public
export const getAchievements = async (req, res) => {
  const { category } = req.query;
  const query = category ? { category } : {};
  
  try {
    const achievements = await Achievement.find(query).sort({ date: -1 });
    return res.status(200).json({ achievements });
  } catch (error) {
    return res.status(500).json({ message: 'Error retrieving achievements', error: error.message });
  }
};

// @desc    Create an achievement
// @route   POST /api/achievements
// @access  Private/Admin
export const createAchievement = async (req, res) => {
  try {
    const achievement = await Achievement.create(req.body);
    return res.status(201).json({ message: 'Achievement created successfully', achievement });
  } catch (error) {
    return res.status(400).json({ message: 'Error creating achievement', error: error.message });
  }
};

// @desc    Update an achievement
// @route   PUT /api/achievements/:id
// @access  Private/Admin
export const updateAchievement = async (req, res) => {
  try {
    const achievement = await Achievement.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!achievement) {
      return res.status(404).json({ message: 'Achievement not found' });
    }
    return res.status(200).json({ message: 'Achievement updated successfully', achievement });
  } catch (error) {
    return res.status(400).json({ message: 'Error updating achievement', error: error.message });
  }
};

// @desc    Delete an achievement
// @route   DELETE /api/achievements/:id
// @access  Private/Admin
export const deleteAchievement = async (req, res) => {
  try {
    const achievement = await Achievement.findByIdAndDelete(req.params.id);
    if (!achievement) {
      return res.status(404).json({ message: 'Achievement not found' });
    }
    return res.status(200).json({ message: 'Achievement deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Error deleting achievement', error: error.message });
  }
};
