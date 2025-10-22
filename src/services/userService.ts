import prisma from '../config/database';
import { User } from '@prisma/client';

export const userService = {
  async getAllUsers(): Promise<User[]> {
    return await prisma.user.findMany({
      include: {
        products: true,
      },
    });
  },

  async getUserById(id: string): Promise<User | null> {
    return await prisma.user.findUnique({
      where: { id },
      include: {
        products: true,
      },
    });
  },

  async getUserByEmail(email: string): Promise<User | null> {
    return await prisma.user.findUnique({
      where: { email },
    });
  },

  async createUser(data: {
    email: string;
    name: string;
    password: string;
  }): Promise<User> {
    return await prisma.user.create({
      data,
    });
  },

  async updateUser(
    id: string,
    data: Partial<Omit<User, 'id' | 'createdAt' | 'updatedAt'>>
  ): Promise<User> {
    return await prisma.user.update({
      where: { id },
      data,
    });
  },

  async deleteUser(id: string): Promise<User> {
    return await prisma.user.delete({
      where: { id },
    });
  },
};
