import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./db";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),

  user: {
    deleteUser: {
      enabled: true,
      beforeDelete: async (user) => {
        await prisma.board.deleteMany({ where: { ownerId: user.id } });
      },
    },
  },

  emailAndPassword: {
    enabled: true,
  },
});