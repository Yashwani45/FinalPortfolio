import express from 'express';
import {
  getAchievements,
  createAchievement,
  updateAchievement,
  deleteAchievement,
} from '../controllers/achievementController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getAchievements)
  .post(protect, adminOnly, createAchievement);

router.route('/:id')
  .put(protect, adminOnly, updateAchievement)
  .delete(protect, adminOnly, deleteAchievement);

export default router;
export { router as achievementRouter };
