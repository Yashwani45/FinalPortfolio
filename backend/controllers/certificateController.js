import Certificate from '../models/Certificate.js';

// @desc    Get all certificates
// @route   GET /api/certificates
// @access  Public
export const getCertificates = async (req, res) => {
  const { category } = req.query;

  try {
    const certCount = await Certificate.countDocuments();
    if (certCount === 0) {
      console.log('Certificates collection is empty. Auto-seeding default certificates...');
      const seedCertificates = [
        { title: 'GFG 160 Algorithmic Challenge', issuer: 'GeeksforGeeks', issueDate: new Date('2025-12-15'), imageUrl: '/assets/certifications/gfg160.png', category: 'Programming' },
        { title: 'Array Coding Certification', issuer: 'HackerRank', issueDate: new Date('2025-08-10'), imageUrl: '/assets/certifications/Arrays.png', category: 'Algorithms' },
        { title: 'Python Programming', issuer: 'Great Learning', issueDate: new Date('2025-06-20'), imageUrl: '/assets/certifications/python.jpeg', category: 'Programming' },
        { title: 'CodeChef Daily Streaks Streak', issuer: 'CodeChef', issueDate: new Date('2025-11-05'), imageUrl: '/assets/certifications/codechef.png', category: 'Competitive Programming' },
        { title: 'SQL Problem Solving Badge', issuer: 'HackerRank', issueDate: new Date('2025-09-12'), imageUrl: '/assets/certifications/sqphackerrank.png', category: 'Databases' },
        { title: 'HTML and CSS Development', issuer: 'Udemy', issueDate: new Date('2025-05-18'), imageUrl: '/assets/certifications/htmlcss.jpeg', category: 'Frontend' },
        { title: 'Cisco Networking Essentials', issuer: 'Cisco Academy', issueDate: new Date('2025-07-22'), imageUrl: '/assets/certifications/cisco.png', category: 'Technical' },
        { title: 'Edureka Web Technologies', issuer: 'Edureka', issueDate: new Date('2025-04-10'), imageUrl: '/assets/certifications/edureka.jpeg', category: 'Frontend' },
        { title: 'Accenture Virtual Internship', issuer: 'Accenture', issueDate: new Date('2025-10-18'), imageUrl: '/assets/certifications/accenture.png', category: 'Internship' },
        { title: 'Advanced CSS Layouts', issuer: 'HackerRank', issueDate: new Date('2025-09-02'), imageUrl: '/assets/certifications/css.png', category: 'Frontend' },
        { title: 'Hackathon Contributor Certificate', issuer: 'Bansal College', issueDate: new Date('2025-10-30'), imageUrl: '/assets/certifications/hackathon.jpeg', category: 'Events' }
      ];
      await Certificate.insertMany(seedCertificates);
    }

    const query = category ? { category } : {};
    const certificates = await Certificate.find(query).sort({ issueDate: -1 });
    return res.status(200).json({ certificates });
  } catch (error) {
    return res.status(500).json({ message: 'Error retrieving certificates', error: error.message });
  }
};

// @desc    Create a certificate
// @route   POST /api/certificates
// @access  Private/Admin
export const createCertificate = async (req, res) => {
  try {
    const certificate = await Certificate.create(req.body);
    return res.status(201).json({ message: 'Certificate created successfully', certificate });
  } catch (error) {
    return res.status(400).json({ message: 'Error creating certificate', error: error.message });
  }
};

// @desc    Update a certificate
// @route   PUT /api/certificates/:id
// @access  Private/Admin
export const updateCertificate = async (req, res) => {
  try {
    const certificate = await Certificate.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!certificate) {
      return res.status(404).json({ message: 'Certificate not found' });
    }
    return res.status(200).json({ message: 'Certificate updated successfully', certificate });
  } catch (error) {
    return res.status(400).json({ message: 'Error updating certificate', error: error.message });
  }
};

// @desc    Delete a certificate
// @route   DELETE /api/certificates/:id
// @access  Private/Admin
export const deleteCertificate = async (req, res) => {
  try {
    const certificate = await Certificate.findByIdAndDelete(req.params.id);
    if (!certificate) {
      return res.status(404).json({ message: 'Certificate not found' });
    }
    return res.status(200).json({ message: 'Certificate deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Error deleting certificate', error: error.message });
  }
};
