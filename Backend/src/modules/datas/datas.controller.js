import { datasService, validation } from "./datas.index.js";

export const datasController = {
  // Create data
  postData: async (req, res, next) => {
    try {
      const { id, title, body } = req.body;

      validation.ensureUserIdProvided(id);
      validation.ensureAllFieldPorivided(title, body);

      const data = await datasService.postData(id, title, body);

      return res.status(201).json({
        success: true,
        message: "Data created successfully",
        data,
      });
    } catch (error) {
      next(error);
    }
  },

  // Get data by ID
  getDataById: async (req, res, next) => {
    try {
      const { id } = req.body;
      console.log(id,"from get data")

      if (!id) {
        return res.status(400).json({
          success: false,
          message: "Please provide an ID",
        });
      }
      const data = await datasService.getDataById(id);
      validation.ensureDataExsists(data)
      return res.status(200).json({
        success: true,
        message: "Data fetched successfully",
        data: {
          userId: data?.userId,
          id: data?.id,
          title: data?.title,
          body: data?.body,
        },
      });
    } catch (error) {
      next(error);
    }
  },

  // Get all data
  getAllData: async (req, res, next) => {
    try {
      const allData = await datasService.getAllData();
      if (!allData || allData.length === 0) {
        return res.status(200).json({
          success: true,
          message: "No data found",
          data: [],
        });
      }
  
      return res.status(200).json({
        success: true,
        message: "All data fetched successfully",
        data: allData,
      });
    } catch (error) {
      next(error);
    }
  },

  // Update data
  updateData: async (req, res, next) => {
    try {
      const { id, title, body } = req.body;

      validation.ensureUserIdProvided(id);
      validation.ensureAnyOneFieldIsProvided(title, body);

      const data = await datasService.updateData(id, title, body);

      return res.status(200).json({
        success: true,
        message: "Data updated successfully",
        data,
      });
    } catch (error) {
      next(error);
    }
  },

  // Delete data
  deleteData: async (req, res, next) => {
    try {
      const { id } = req.body;
      console.log(id,"from the delete backednd")
      validation.ensureUserIdProvided(id, "Please provide an ID to delete data");

      const data = await datasService.deleteData(id);

      return res.status(200).json({
        success: true,
        message: "Data deleted successfully",
        data,
      });
    } catch (error) {
      next(error);
    }
  },
  getuserById : async(req,res,next)=>{
    try {
        const {id} = req.body
        validation.ensureUserIdProvided(id)
        console.log(id)
    const data = await datasService.getUserById(id)
    return res.status(201).json(data)
    } catch (error) {
        next(error)
    }
    

  }
};
