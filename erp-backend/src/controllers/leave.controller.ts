import { Request, Response } from 'express';
import leaveService from '../services/leave.service';

export const applyLeave = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.userId; // ✅ From JWT token
        const { reason, fromDate, toDate } = req.body;

        const leave = await leaveService.applyLeave(
            Number(userId),
            reason,
            new Date(fromDate),
            new Date(toDate)
        );

        res.status(201).json({
            message: 'Leave applied successfully',
            data: leave,
        });
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
};

export const getAllLeaves = async (req: Request, res: Response) => {
    try {
        const leaves = await leaveService.getAllLeaves();
        res.status(200).json(leaves);
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
};
