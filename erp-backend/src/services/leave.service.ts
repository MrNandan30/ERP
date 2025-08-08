import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const applyLeave = async (userId: number, reason: string, fromDate: Date, toDate: Date) => {
    return await prisma.leave.create({
        data: {
            userId,
            reason,
            fromDate,
            toDate,
        },
    });
};

const getAllLeaves = async () => {
    return await prisma.leave.findMany({
        include: {
            user: true,
        },
    });
};

export default { applyLeave, getAllLeaves };
