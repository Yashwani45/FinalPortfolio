import express from 'express';
import {
  getResumes,
  getActiveResume,
  createResume,
  updateResume,
  deleteResume,
  downloadResume,
} from '../controllers/resumeController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, adminOnly, getResumes)
  .post(protect, adminOnly, createResume);

router.route('/:id')
  .put(protect, adminOnly, updateResume)
  .delete(protect, adminOnly, deleteResume);

// Public routes
router.get('/active/view', getActiveResume);
router.get('/download/:id', downloadResume); // tracking link

export default router;
