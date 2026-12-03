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


export { app }


//node js api error read
//read about BSON data

// username="kumarrohit35511_db_user"
// pass="kA9CR9AHt5TEIV71"
// connectionstring="mongodb+srv://kumarrohit35511_db_user:kA9CR9AHt5TEIV71@cluster0.twvfsrf.mongodb.net/"

// PORT=8000
// MONGODB_URI=mongodb+srv://kumarrohit35511_db_user:kA9CR9AHt5TEIV71@cluster0.twvfsrf.mongodb.net
// CORS_ORIGIN=*