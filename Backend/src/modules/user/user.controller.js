import { validation } from "./user.index.js";
import { userService } from "./user.service.js";

// Create new unser

export const userController = {
    register: async (req, res, next) => {
        try {
            const { name } = req.body;
            console.log("controller", name);

            if (!name) {
                return res.status(400).json({
                    success: false,
                    message: "Please provide a name",
                });
            }

            const user = await userService.register(name);

            return res.status(201).json({
                success: true,
                message: "User registered successfully",
                data: {
                    id: user.id,
                    name: user.name,
                },
            });
        } catch (error) {
            next(error);
        }
    },

// Get all user

getAllUser: async (req, res, next) => {
    try {
      const users = await userService.getAllUser();
      console.log("Fetched users:", users);
      return res.status(200).json({
        success: true,
        message: "User data loaded successfully",
        data: users
      });
    } catch (error) {
      console.error("Error in getAllUser:", error);
      next(error);
    }
  }
  
  

};




