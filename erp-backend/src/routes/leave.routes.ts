import { Router } from 'express';
import { applyLeave, getAllLeaves } from '../controllers/leave.controller';
import { authenticateToken, authorizeRoles } from '../middleware/auth.middleware';

const router = Router();

router.use(authenticateToken);
router.use(authorizeRoles('employee', 'admin'));

router.post('/apply', applyLeave);
router.get('/', getAllLeaves);

export default router;
