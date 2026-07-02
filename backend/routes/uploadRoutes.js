import express from 'express';
import { protect, adminOnly } from '../middleware/authMiddleware.js';
import { uploadSingle, handleFileUpload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

// Route to handle single file upload
router.post('/', protect, adminOnly, uploadSingle, handleFileUpload, (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }
  return res.status(200).json({
    message: 'File uploaded successfully',
    url: req.file.path,
  });
});

export default router;
