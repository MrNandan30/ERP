import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const getAllUsers = async () => {
    return await prisma.user.findMany();
};

const getUserById = async (id: number) => {
    return await prisma.user.findUnique({
        where: { id }
    });
};

const updateUser = async (id: number, data: any) => {
    return await prisma.user.update({
        where: { id },
        data
    });
};

const deleteUser = async (id: number) => {
    return await prisma.user.delete({
        where: { id }
    });
};

export default { getAllUsers, getUserById, updateUser, deleteUser };
