import express from 'express';
import { applyForLeave, getPendingRequests, approveRejectRequest } from '../controllers/leaveController.js';
import { authenticate, authorizeManager } from '../middleware/auth.js';
import { users } from '../data/mockData.js';

const router = express.Router();

// Adding users to request for middleware access
router.use((req, res, next) => {
  req.users = users;
  next();
});

router.post('/apply', authenticate, applyForLeave);
router.get('/pending', authenticate, authorizeManager, getPendingRequests);
router.post('/approve/:id', authenticate, authorizeManager, approveRejectRequest);

export default router;