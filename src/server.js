import app from "./app.js";
import { env } from "./config/env.js"
import connectDB from "./config/db.js";

await connectDB();

app.listen(env.PORT, '127.0.0.1', (err) => {    
    if(err) throw err
  console.log(`Server is running at port number : ${env.PORT}`);
});