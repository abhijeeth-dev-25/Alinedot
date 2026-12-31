import app from "./app.js";
import dotenv from "dotenv";
import { env } from "./config/env.js"
import connectDB from "./config/db.js";

dotenv.config();
connectDB();

app.listen(env.PORT, '127.0.0.1', (err) => {    
    if(err) throw err
  console.log(`Server is running at port number : ${env.PORT}`);
});