// Import dependencies
import { datasRepository, validation } from "./datas.index.js";

export const datasService = {
  // 🟢 CREATE: Add new data
  postData: async (id, title, body) => {
    console.log(id, "from data service");

    // 1️⃣ Validate user exists
    const user = await datasRepository.findUserById(Number(id));
    validation.ensureUserExists(user);

    // 2️⃣ Create data
    const data = await datasRepository.postData(id, body, title);
    return data;
  },

  // 🔵 READ: Get data by ID
  getDataById: async (id) => {
    const data = await datasRepository.findDataById(Number(id));
    validation.ensureDataExsists(data, "No data found for the given ID");
    return data;
  },

  // 🔵 READ: Get all data
  getAllData: async () => {
    const allData = await datasRepository.getData();
    validation.ensureDataExsists(allData, "No data found in the database");
    return allData;
  },

  // 🟠 UPDATE: Modify existing data
  updateData: async (id, body, title) => {
    validation.ensureUserIdProvided(id);
    validation.ensureAnyOneFieldIsProvided(title, body);
  
    const existingData = await datasRepository.findDataById(id);
    validation.ensureDataExsists(existingData, "No data found to update");
  
    const updatedData = await datasRepository.updateData(id, body, title);
    return updatedData;
  },
  

  // 🔴 DELETE: Remove data
  deleteData: async (id) => {
    const existingData = await datasRepository.findDataById(Number(id));
    validation.ensureDataExsists(existingData, "Data not found for deletion");

    const deletedData = await datasRepository.deleteData(Number(id));
    return deletedData;
  },

  // 🟣 EXTRA: Get user by ID (optional helper)
  getUserById: async (id) => {
    const user = await datasRepository.findUserById(Number(id));
    validation.ensureUserExists(user);
    return user;
  },
};
