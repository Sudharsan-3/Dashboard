// Importing prisma from datas.index.js
import { prisma } from "./datas.index.js";

export const datasRepository = {
  // Checking user id in database
  findUserById: async (id) => {
    return await prisma.user.findUnique({
      where: { id: Number(id) },
    });
  },

  // Find data by id
  findDataById: async (id) => {
    return await prisma.post.findUnique({
      where: { id: Number(id) },
    });
  },

  // Posting user-provided data
  postData: async (id, body, title) => {
    return await prisma.post.create({
      data: {
        userId: Number(id),
        body,
        title,
      },
    });
  },

  // Reading all data
  getData: async () => {
    return await prisma.post.findMany();
  },

  // Updating a data
  updateData: async (id, title,body ) => {
    const updateFields = {};
  
    if (title) updateFields.title = title;
    if (body) updateFields.body = body;
  
    return await prisma.post.update({
      where: {
        id: Number(id),
      },
      data: updateFields,
    });
  },
  

  // Deleting data
  deleteData: async (id) => {
    return await prisma.post.delete({
      where: { id: Number(id) },
    });
  },
};
