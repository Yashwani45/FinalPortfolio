import Project from '../models/Project.js';

// @desc    Get all projects (public or filtered)
// @route   GET /api/projects
// @access  Public
export const getProjects = async (req, res) => {
  const { category, featured } = req.query;

  try {
    const projCount = await Project.countDocuments();
    if (projCount === 0) {
      console.log('Projects collection is empty. Auto-seeding default projects...');
      const seedProjects = [
        {
          title: 'Fitness Tracker Website',
          category: 'Web Development',
          thumbnail: '/assets/output.png',
          description: 'An AI-powered web dashboard that logs, tracks, and charts fitness metrics, workout regimens, and nutritional intake.',
          techStack: ['HTML5', 'CSS3', 'JavaScript', 'Vanilla CSS'],
          githubLink: 'https://github.com/Yashwani45/FitnessTracker/',
          liveLink: '',
          featured: true,
          status: 'Completed',
          displayOrder: 1
        },
        {
          title: 'Brainwave-UI',
          category: 'UI/UX Design',
          thumbnail: '/assets/brainwave.jpeg',
          description: 'A beautiful, modern, luxury landing page layout highlighting next-gen AI tech features with responsive design.',
          techStack: ['React', 'Tailwind CSS', 'Framer Motion'],
          githubLink: 'https://github.com/Yashwani45/Brainwave-UI/',
          liveLink: '',
          featured: true,
          status: 'Completed',
          displayOrder: 2
        },
        {
          title: 'PayNova Digital Transaction Platform',
          category: 'Web Development',
          thumbnail: '/assets/paynova.jpeg',
          description: 'A digital payment layout with client dashboard panels to initiate mock transactions, view ledger reports, and transfer funds.',
          techStack: ['HTML5', 'CSS3', 'JavaScript', 'SQL'],
          githubLink: 'https://github.com/Yashwani45/PayNova/',
          liveLink: '',
          featured: false,
          status: 'Completed',
          displayOrder: 3
        },
        {
          title: 'Calculator Pro Website',
          category: 'Web Development',
          thumbnail: '/assets/calculator.jpeg',
          description: 'An advanced web calculator supporting math functions, neat button ripple hover states, and history logs.',
          techStack: ['HTML5', 'CSS3', 'JavaScript'],
          githubLink: 'https://github.com/Yashwani45/Calculaterpro/',
          liveLink: '',
          featured: false,
          status: 'Completed',
          displayOrder: 4
        },
        {
          title: 'AI Powered Smart Learning & Job Recommender',
          category: 'AI/ML',
          thumbnail: '/assets/path.png',
          description: 'PathPilotAI - A learning pathway builder and job recommendation engine leveraging ML algorithms to parse skill sets.',
          techStack: ['Python', 'HTML5', 'CSS3', 'JavaScript'],
          githubLink: 'https://github.com/Yashwani45/url-short/',
          liveLink: '',
          featured: true,
          status: 'Completed',
          displayOrder: 5
        },
        {
          title: 'Personal Portfolio Website',
          category: 'Web Development',
          thumbnail: '/assets/port.png',
          description: 'A static developer showcase highlighting skills, credentials, certifications, and academic performance.',
          techStack: ['HTML5', 'CSS3', 'JavaScript'],
          githubLink: 'https://github.com/Yashwani45/Personal-Portfolio-main',
          liveLink: 'https://portfolio-site-9840.onrender.com',
          featured: true,
          status: 'Completed',
          displayOrder: 6
        }
      ];
      await Project.insertMany(seedProjects);
    }

    const query = {};
    if (category) query.category = category;
    if (featured === 'true') query.featured = true;

    const projects = await Project.find(query).sort({ displayOrder: 1, createdAt: -1 });
    return res.status(200).json({ projects });
  } catch (error) {
    return res.status(500).json({ message: 'Error retrieving projects', error: error.message });
  }
};

// @desc    Get a single project by ID
// @route   GET /api/projects/:id
// @access  Public
export const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    return res.status(200).json({ project });
  } catch (error) {
    return res.status(500).json({ message: 'Error retrieving project', error: error.message });
  }
};

// @desc    Create a new project
// @route   POST /api/projects
// @access  Private/Admin
export const createProject = async (req, res) => {
  try {
    const projectData = { ...req.body };
    
    // Parse JSON string fields if sent via FormData
    if (typeof projectData.techStack === 'string') {
      try {
        projectData.techStack = JSON.parse(projectData.techStack);
      } catch (e) {
        projectData.techStack = projectData.techStack.split(',').map(s => s.trim());
      }
    }
    if (typeof projectData.images === 'string') {
      try {
        projectData.images = JSON.parse(projectData.images);
      } catch (e) {
        projectData.images = [];
      }
    }

    const project = await Project.create(projectData);
    return res.status(201).json({ message: 'Project created successfully', project });
  } catch (error) {
    return res.status(400).json({ message: 'Error creating project', error: error.message });
  }
};

// @desc    Update a project
// @route   PUT /api/projects/:id
// @access  Private/Admin
export const updateProject = async (req, res) => {
  try {
    const projectData = { ...req.body };

    if (typeof projectData.techStack === 'string') {
      try {
        projectData.techStack = JSON.parse(projectData.techStack);
      } catch (e) {
        projectData.techStack = projectData.techStack.split(',').map(s => s.trim());
      }
    }
    if (typeof projectData.images === 'string') {
      try {
        projectData.images = JSON.parse(projectData.images);
      } catch (e) {
        // Fallback
      }
    }

    const project = await Project.findByIdAndUpdate(req.params.id, projectData, {
      new: true,
      runValidators: true,
    });

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    return res.status(200).json({ message: 'Project updated successfully', project });
  } catch (error) {
    return res.status(400).json({ message: 'Error updating project', error: error.message });
  }
};

// @desc    Delete a project
// @route   DELETE /api/projects/:id
// @access  Private/Admin
export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    return res.status(200).json({ message: 'Project deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Error deleting project', error: error.message });
  }
};
