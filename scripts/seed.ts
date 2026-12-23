
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";

const adapter = new PrismaNeon({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  // 1. User create ya find
  const user = await prisma.user.upsert({
    where: { email: "test@example.com" },
    update: {},
    create: {
      name: "Test User",
      email: "test@example.com",
      passwordHash: "test_hash_123",
    },
  });

  console.log("User ready:", user.id);

  // 2. Dono Boards create ya find
  const boardNames = ["My First Board", "My Second Board"];

  for (const boardName of boardNames) {
    let board = await prisma.board.findFirst({
      where: {
        title: boardName,
        ownerId: user.id,
      },
      include: { columns: true },
    });

    if (!board) {
      board = await prisma.board.create({
        data: {
          title: boardName,
          ownerId: user.id,
          columns: {
            create: [
              { title: "To Do", position: 0 },
              { title: "In Progress", position: 1 },
              { title: "Done", position: 2 },
            ],
          },
        },
        include: { columns: true },
      });

      console.log("Board created:", board.title);
    }

    // 3. Missing Columns create
    const columnNames = ["To Do", "In Progress", "Done"];

    for (let i = 0; i < columnNames.length; i++) {
      const columnName = columnNames[i];

      const existingColumn = board.columns.find(
        (column) => column.title === columnName
      );

      if (!existingColumn) {
        await prisma.column.create({
          data: {
            title: columnName,
            position: i,
            boardId: board.id,
          },
        });
      }
    }

    // 4. Columns dobara fetch
    const columns = await prisma.column.findMany({
      where: { boardId: board.id },
    });

    const todo = columns.find((c) => c.title === "To Do")!;
    const progress = columns.find(
      (c) => c.title === "In Progress"
    )!;
    const done = columns.find((c) => c.title === "Done")!;

    // 5. Sample Tasks
    const tasks = [
      {
        title: "Create Login Page",
        description: "Build the login page",
        priority: "HIGH" as const,
        position: 0,
        columnId: todo.id,
      },
      {
        title: "Design Dashboard",
        description: "Create dashboard UI",
        priority: "MEDIUM" as const,
        position: 1,
        columnId: todo.id,
      },
      {
        title: "Setup Database",
        description: "Connect Neon with Prisma",
        priority: "HIGH" as const,
        position: 0,
        columnId: progress.id,
      },
      {
        title: "Build Navbar",
        description: "Create responsive navbar",
        priority: "MEDIUM" as const,
        position: 0,
        columnId: todo.id,
      },
      {
        title: "Create Footer",
        description: "Build website footer",
        priority: "LOW" as const,
        position: 1,
        columnId: todo.id,
      },
      {
        title: "Build Hero Section",
        description: "Create homepage hero",
        priority: "HIGH" as const,
        position: 0,
        columnId: done.id,
      },
    ];

    // First 3 Tasks for first Board, last 3 for second
    const boardTasks =
      boardName === "My First Board"
        ? tasks.slice(0, 3)
        : tasks.slice(3, 6);

    // 6. Duplicate check aur Task create
    for (const item of boardTasks) {
      const existingTask = await prisma.task.findFirst({
        where: {
          title: item.title,
          columnId: item.columnId,
        },
      });

      if (!existingTask) {
        await prisma.task.create({ data: item });
        console.log("Task created:", item.title);
      }
    }

    console.log("Board completed:", boardName);
  }

  console.log("All seed data completed successfully!");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
