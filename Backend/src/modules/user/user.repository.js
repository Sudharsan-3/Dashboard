import { prisma } from "./user.index.js";


export const userRepository = {
  findByName: (name) =>
    prisma.user.findUnique({
      where: { name },
    }),

  createUser: (name) =>
    prisma.user.create({
      data: { name },
    }),

    getAllUser : ()=>
        prisma.user.findMany(),
    


};
