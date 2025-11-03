import express from "express";
import { configDotenv } from "dotenv";
import cors from "cors"
import bodyParser from "body-parser";


configDotenv()

const app = express()
const port = process.env.PORT

import { userRoute } from "./src/modules/user/user.index.js";

app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cors())

app.use("/user",userRoute)

app.listen(port,()=>{
    console.log(`App is runnig on ${port}`)
})