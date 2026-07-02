import express from 'express';
import {
  getExperiences,
  createExperience,
  updateExperience,
  deleteExperience,
} from '../controllers/experienceController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getExperiences)
  .post(protect, adminOnly, createExperience);

router.route('/:id')
  .put(protect, adminOnly, updateExperience)
  .delete(protect, adminOnly, deleteExperience);

export default router;
