import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  const user1 = await prisma.user.upsert({
    where: { email: 'john.doe@example.com' },
    update: {},
    create: {
      email: 'john.doe@example.com',
      name: 'John Doe',
      password: 'hashedpassword123',
    },
  });

  const user2 = await prisma.user.upsert({
    where: { email: 'jane.smith@example.com' },
    update: {},
    create: {
      email: 'jane.smith@example.com',
      name: 'Jane Smith',
      password: 'hashedpassword456',
    },
  });

  console.log(`✅ Created users: ${user1.name}, ${user2.name}`);

  const product1 = await prisma.product.create({
    data: {
      name: 'Laptop',
      description: 'High-performance laptop for developers',
      price: 1299.99,
      stock: 10,
      userId: user1.id,
    },
  });

  const product2 = await prisma.product.create({
    data: {
      name: 'Wireless Mouse',
      description: 'Ergonomic wireless mouse',
      price: 29.99,
      stock: 50,
      userId: user1.id,
    },
  });

  const product3 = await prisma.product.create({
    data: {
      name: 'Mechanical Keyboard',
      description: 'RGB mechanical keyboard with blue switches',
      price: 149.99,
      stock: 25,
      userId: user2.id,
    },
  });

  console.log(`✅ Created products: ${product1.name}, ${product2.name}, ${product3.name}`);
  console.log('🎉 Database seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
