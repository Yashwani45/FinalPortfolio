import Project from '../models/Project.js';

// @desc    Get all projects (public or filtered)
// @route   GET /api/projects
// @access  Public
export const getProjects = async (req, res) => {
  const { category, featured } = req.query;
  const query = {};

  if (category) query.category = category;
  if (featured === 'true') query.featured = true;

  try {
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
