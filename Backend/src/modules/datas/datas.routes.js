import express from "express"
import { datasController } from "./datas.index.js";

const router = express.Router()

router.post("/postData",datasController.postData)

router.post("/getDataById",datasController.getDataById)

router.get("/getAllData",datasController.getAllData)

router.patch("/UpdateData",datasController.updateData)

router.delete("/deleteData",datasController.deleteData)

router.get("/getUserById",datasController.getuserById)

export default router