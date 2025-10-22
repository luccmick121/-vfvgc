import prisma from '../config/database';
import { Product } from '@prisma/client';

export const productService = {
  async getAllProducts(): Promise<Product[]> {
    return await prisma.product.findMany({
      include: {
        user: true,
      },
    });
  },

  async getProductById(id: string): Promise<Product | null> {
    return await prisma.product.findUnique({
      where: { id },
      include: {
        user: true,
      },
    });
  },

  async getProductsByUserId(userId: string): Promise<Product[]> {
    return await prisma.product.findMany({
      where: { userId },
    });
  },

  async createProduct(data: {
    name: string;
    description?: string;
    price: number;
    stock?: number;
    userId: string;
  }): Promise<Product> {
    return await prisma.product.create({
      data,
    });
  },

  async updateProduct(
    id: string,
    data: Partial<Omit<Product, 'id' | 'createdAt' | 'updatedAt'>>
  ): Promise<Product> {
    return await prisma.product.update({
      where: { id },
      data,
    });
  },

  async deleteProduct(id: string): Promise<Product> {
    return await prisma.product.delete({
      where: { id },
    });
  },

  async updateStock(id: string, quantity: number): Promise<Product> {
    const product = await prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      throw new Error('Product not found');
    }

    return await prisma.product.update({
      where: { id },
      data: {
        stock: product.stock + quantity,
      },
    });
  },
};
