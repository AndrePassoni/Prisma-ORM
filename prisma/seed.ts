import { prisma } from "@/prisma";

async function seed() {
    await prisma.user.createMany({
        data: [
            {
                name: "John Doe",
                email: "john.doe@example.com"
            },
            {
                name: "Jane Smith",
                email: "jane.smith@example.com"
            },
        ],
    })
}
seed().then(() => {
    console.log("Database seeded!")
    prisma.$disconnect()
})