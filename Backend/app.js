    import express from "express";
    import { configDotenv } from "dotenv";
    import cors from "cors"
    import bodyParser from "body-parser";


    configDotenv()

    const app = express()
    
    import { errorHandler } from "./src/middleware/errorHandler.js";
    import { userRoute } from "./src/modules/user/user.index.js";
    import { datasRoutes } from "./src/modules/datas/datas.index.js";


    app.use(express.json());
    app.use(bodyParser.urlencoded({ extended: true }));
    app.use(bodyParser.json());
    app.use(cors())
    

    app.use("/user",userRoute)
    app.use("/data",datasRoutes)

    app.use(errorHandler)
   

    export default app ;