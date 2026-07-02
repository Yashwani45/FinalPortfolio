import express from 'express';
import {
  sendMessage,
  getMessages,
  toggleRepliedStatus,
  deleteMessage,
} from '../controllers/contactController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', sendMessage); // Public message post

// Admin only routes
router.get('/messages', protect, adminOnly, getMessages);
router.put('/messages/:id/reply', protect, adminOnly, toggleRepliedStatus);
router.delete('/messages/:id', protect, adminOnly, deleteMessage);

export default router;
