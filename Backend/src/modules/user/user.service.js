import { userRepository } from "./user.repository.js";
import { validation } from "./user.index.js";

export const userService = {
  register: async (name) => {
    console.log("service", name);
    const existingUser = await userRepository.findByName(name);
    // if (existingUser) {
    //   const error = new Error("User already exists");
    //   error.statusCode = 409;
    //   throw error;
    // }
    // validation.ensureUserUnique(existingUser)
    console.log("existingUser", name);
    return await userRepository.createUser(name);
  },
  getAllUser : async()=>{
    return await userRepository.getAllUser()
  }

};
