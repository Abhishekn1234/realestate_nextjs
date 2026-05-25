import { prisma } from "../../server/src/config/db";

async function main() {
  // 1. Create a user first (IMPORTANT)
  const user = await prisma.user.create({
    data: {
      name: "Test User",
      email: "test@example.com",
      password: "123456",
    },
  });

  // 2. Create properties
  await prisma.property.createMany({
    data: [
      {
        title: "Luxury Villa",
        description: "Beautiful sea facing villa",
        city: "Mumbai",
        location: "Bandra West",
        price: 5000000,
        bedrooms: 4,
        propertyType: "Villa",
        images: [],
        userId: user.id,
      },
      {
        title: "Modern Apartment",
        description: "City center apartment",
        city: "Bangalore",
        location: "Indiranagar",
        price: 2000000,
        bedrooms: 2,
        propertyType: "Apartment",
        images: [],
        userId: user.id,
      },
    ],
  });

  console.log("✅ Seed completed successfully");
}

main()
  .catch((e) => {
    console.error(e);
   
  })
  .finally(async () => {
    await prisma.$disconnect();
  });