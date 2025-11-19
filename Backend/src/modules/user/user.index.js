// import { PrismaClient } from "@prisma/client";
// export const prisma = new PrismaClient()
export {prisma} from "../../PrismaHub/client.js"

export {validation} from "../../utils/validation.js"

export { userController } from "./user.controller.js";
export { userService } from "./user.service.js";
export { userRepository } from "./user.repository.js";
export { default as userRoute } from "./user.routes.js";
