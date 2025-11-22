import { prisma } from "./user.index.js";

export const userRepository = {
  findByName: async (name) => {
    try {
      return await prisma.user.findFirst({
        where: { name },
      });
    } catch (error) {
      console.error("Error in findByName:", error);
      throw new Error("Failed to find user by name");
    }
  },

  createUser: async (name) => {
    try {
      return await prisma.user.create({
        data: { name },
      });
    } catch (error) {
      console.error("Error in createUser:", error);
      throw new Error("Failed to create user");
    }
  },

  getAllUser: async () => {
    try {
      return await prisma.user.findMany();
    } catch (error) {
      console.error("Error in getAllUser:", error);
      throw new Error("Failed to fetch users");
    }
  },
};
