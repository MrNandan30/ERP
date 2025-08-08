import { Request, Response } from 'express';
import attendanceService from '../services/attendance.service';

interface AuthRequest extends Request {
    user?: any;
}

export const checkIn = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user.userId; // ✅ from token, not body
        const attendance = await attendanceService.checkIn(Number(userId));
        res.status(201).json(attendance);
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
};

export const checkOut = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user.userId; // ✅ from token, not body
        const attendance = await attendanceService.checkOut(Number(userId));
        res.status(200).json({
            message: 'Check-out successful',
            data: attendance,
        });
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
};
