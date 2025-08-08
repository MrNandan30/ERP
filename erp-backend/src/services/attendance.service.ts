import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const checkIn = async (userId: number) => {
    return prisma.attendance.create({
        data: {
            userId,
            checkIn: new Date(),
        },
    });
};


const checkOut = async (userId: number) => {
    const lastRecord = await prisma.attendance.findFirst({
        where: {
            userId: userId,
            checkOut: null,
        },
        orderBy: {
            checkIn: 'desc',
        },
    });

    if (!lastRecord) {
        throw new Error('No check-in record found for this user.');
    }

    return await prisma.attendance.update({
        where: { id: lastRecord.id },
        data: { checkOut: new Date() },
    });
};

export default { checkIn, checkOut };
