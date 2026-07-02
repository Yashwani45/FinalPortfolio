import Skill from '../models/Skill.js';

// @desc    Get all skills
// @route   GET /api/skills
// @access  Public
export const getSkills = async (req, res) => {
  try {
    const skills = await Skill.find({}).sort({ displayOrder: 1, name: 1 });
    return res.status(200).json({ skills });
  } catch (error) {
    return res.status(500).json({ message: 'Error retrieving skills', error: error.message });
  }
};

// @desc    Create a new skill
// @route   POST /api/skills
// @access  Private/Admin
export const createSkill = async (req, res) => {
  try {
    const skill = await Skill.create(req.body);
    return res.status(201).json({ message: 'Skill added successfully', skill });
  } catch (error) {
    return res.status(400).json({ message: 'Error creating skill', error: error.message });
  }
};

// @desc    Update a skill
// @route   PUT /api/skills/:id
// @access  Private/Admin
export const updateSkill = async (req, res) => {
  try {
    const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!skill) {
      return res.status(404).json({ message: 'Skill not found' });
    }
    return res.status(200).json({ message: 'Skill updated successfully', skill });
  } catch (error) {
    return res.status(400).json({ message: 'Error updating skill', error: error.message });
  }
};

// @desc    Delete a skill
// @route   DELETE /api/skills/:id
// @access  Private/Admin
export const deleteSkill = async (req, res) => {
  try {
    const skill = await Skill.findByIdAndDelete(req.params.id);
    if (!skill) {
      return res.status(404).json({ message: 'Skill not found' });
    }
    return res.status(200).json({ message: 'Skill deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Error deleting skill', error: error.message });
  }
};
