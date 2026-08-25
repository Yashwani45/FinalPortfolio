import Resume from '../models/Resume.js';

// @desc    Get all resumes (admin list)
// @route   GET /api/resumes
// @access  Private/Admin
export const getResumes = async (req, res) => {
  try {
    const resCount = await Resume.countDocuments();
    if (resCount === 0) {
      console.log('Resumes collection is empty. Auto-seeding default active resume...');
      await Resume.create({
        title: 'Yashwani Kushwaha Resume',
        pdfUrl: '/assets/Ykush-PersonalResume .pdf',
        version: 'v1.0',
        isActive: true,
        downloadCount: 0
      });
    }

    const resumes = await Resume.find({}).sort({ createdAt: -1 });
    return res.status(200).json({ resumes });
  } catch (error) {
    return res.status(500).json({ message: 'Error retrieving resumes', error: error.message });
  }
};

// @desc    Get active resume (public view)
// @route   GET /api/resumes/active
// @access  Public
export const getActiveResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ isActive: true });
    if (!resume) {
      return res.status(404).json({ message: 'No active resume found' });
    }
    return res.status(200).json({ resume });
  } catch (error) {
    return res.status(500).json({ message: 'Error retrieving active resume', error: error.message });
  }
};

// @desc    Create/Upload a resume version
// @route   POST /api/resumes
// @access  Private/Admin
export const createResume = async (req, res) => {
  const { title, pdfUrl, version, isActive } = req.body;

  try {
    // If setting active, deactivate other resumes first
    if (isActive === true || isActive === 'true') {
      await Resume.updateMany({}, { isActive: false });
    }

    const resume = await Resume.create({
      title,
      pdfUrl,
      version,
      isActive: isActive === true || isActive === 'true',
    });

    return res.status(201).json({ message: 'Resume uploaded successfully', resume });
  } catch (error) {
    return res.status(400).json({ message: 'Error uploading resume', error: error.message });
  }
};

// @desc    Update resume details or toggle active status
// @route   PUT /api/resumes/:id
// @access  Private/Admin
export const updateResume = async (req, res) => {
  const { title, pdfUrl, version, isActive } = req.body;

  try {
    const resume = await Resume.findById(req.params.id);
    if (!resume) {
      return res.status(404).json({ message: 'Resume not found' });
    }

    if (isActive === true || isActive === 'true') {
      // Deactivate other resumes
      await Resume.updateMany({ _id: { $ne: req.params.id } }, { isActive: false });
      resume.isActive = true;
    } else if (isActive === false || isActive === 'false') {
      resume.isActive = false;
    }

    if (title) resume.title = title;
    if (pdfUrl) resume.pdfUrl = pdfUrl;
    if (version) resume.version = version;

    await resume.save();
    return res.status(200).json({ message: 'Resume updated successfully', resume });
  } catch (error) {
    return res.status(400).json({ message: 'Error updating resume', error: error.message });
  }
};

// @desc    Delete a resume version
// @route   DELETE /api/resumes/:id
// @access  Private/Admin
export const deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);
    if (!resume) {
      return res.status(404).json({ message: 'Resume not found' });
    }

    if (resume.isActive) {
      return res.status(400).json({ message: 'Cannot delete the active resume. Set another one as active first.' });
    }

    await Resume.findByIdAndDelete(req.params.id);
    return res.status(200).json({ message: 'Resume deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Error deleting resume', error: error.message });
  }
};

// @desc    Track resume download & redirect
// @route   GET /api/resumes/download/:id
// @access  Public
export const downloadResume = async (req, res) => {
  try {
    const { id } = req.params;
    let resume;
    
    if (id === 'active') {
      resume = await Resume.findOne({ isActive: true });
    } else {
      resume = await Resume.findById(id);
    }

    if (!resume) {
      return res.status(404).json({ message: 'Resume file not found' });
    }

    // Increment download count
    resume.downloadCount += 1;
    await resume.save();

    // Redirect to actual file URL (Cloudinary or local static path)
    return res.redirect(resume.pdfUrl);
  } catch (error) {
    return res.status(500).json({ message: 'Error downloading resume', error: error.message });
  }
};
