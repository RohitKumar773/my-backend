import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();
app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
})); //read more about cors

app.use(express.json({ limit: "16kb" })) //read more about express json or others, body parser, multer(file handling)
app.use(express.urlencoded({ extended: true, limit: "16kb" }))
app.use(express.static("public"))
app.use(cookieParser())


//import routes
import userRouter from "./routes/user.routes.js";

//routes
app.use("/api/v1/user", userRouter)

export { app }


//node js api error read
//read about BSON data
