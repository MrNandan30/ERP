import { Router } from 'express';
import { checkIn, checkOut } from '../controllers/attendance.controller';
import { authenticateToken, authorizeRoles } from '../middleware/auth.middleware';

const router = Router();
router.use(authenticateToken);
router.use(authorizeRoles('admin','employee'));

router.post('/checkin', checkIn);
router.post('/checkout', checkOut); // POST, not PUT, no :id

export default router;
