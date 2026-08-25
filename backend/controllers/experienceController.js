import Experience from '../models/Experience.js';

// @desc    Get all experiences
// @route   GET /api/experiences
// @access  Public
export const getExperiences = async (req, res) => {
  try {
    const expCount = await Experience.countDocuments();
    if (expCount === 0) {
      console.log('Experiences collection is empty. Auto-seeding 5 journey milestones...');
      const seedExperiences = [
        {
          companyName: 'Self-Learning',
          role: 'Curiosity Milestone',
          duration: '2023',
          description: 'Discovered web development by inspecting websites and wondering how they worked. Built my first HTML page and felt the thrill of creating something from nothing.',
          technologies: ['HTML', 'CSS', 'JavaScript'],
        },
        {
          companyName: 'Self-Learning',
          role: 'Learning Fundamentals',
          duration: 'Early 2024',
          description: 'Dove deep into JavaScript, CSS layouts, and responsive design. Spent months building small projects that broke often and taught everything.',
          technologies: ['JS', 'CSS Layouts', 'Java', 'SQL'],
        },
        {
          companyName: 'Codesoft',
          companyLogo: '/assets/mern.png',
          role: 'Web Development Intern',
          duration: 'Oct 2025 - Nov 2025',
          description: 'Basics of HTML5, CSS3, JavaScript, and Canva. Built static web structures, styled elements with CSS layouts, and added interactivity using vanilla JS.',
          technologies: ['HTML5', 'CSS3', 'JavaScript', 'Canva'],
          completionCertificateUrl: '/assets/certifications/codesoft.jpeg',
        },
        {
          companyName: 'Academic / Personal',
          role: 'Building Real Products',
          duration: 'Late 2025',
          description: 'Built full-stack MERN products (Fitness Tracker, PayNova, PathPilot AI), published IEEE research on emotion recognition, and earned competitive programming badges.',
          technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind'],
        },
        {
          companyName: 'Self-Improvement',
          role: 'Engineering Scalable Systems',
          duration: 'Present',
          description: 'Preparing for full-time engineering placement opportunities, system design interviews, and freelance web product projects.',
          technologies: ['System Design', 'AWS', 'REST APIs', 'Full Stack MERN'],
        }
      ];
      await Experience.insertMany(seedExperiences);
    }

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
