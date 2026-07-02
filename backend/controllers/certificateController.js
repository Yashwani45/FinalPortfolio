import Certificate from '../models/Certificate.js';

// @desc    Get all certificates
// @route   GET /api/certificates
// @access  Public
export const getCertificates = async (req, res) => {
  const { category } = req.query;
  const query = category ? { category } : {};

  try {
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
