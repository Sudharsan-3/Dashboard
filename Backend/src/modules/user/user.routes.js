import express from "express";
import { userController } from "./user.controller.js";

const router = express.Router();

router.post("/register", userController.register);

router.get('/getAllUser', async (req, res, next) => {
  try {
    console.log('Fetching users...');
    const users = await prisma.user.findMany();  // adjust to your model
    console.log('Users fetched:', users);
    res.json(users);
  } catch (err) {
    console.error('Error in getAllUser:', err);
    next(err); // Pass error to errorHandler
  }
});


export default router;
