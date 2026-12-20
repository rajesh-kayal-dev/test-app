import app from "./app.js";
import dotenv from "dotenv";
import { ConnectDb } from "./config/db.js";

dotenv.config();

const PORT = process.env.PORT || 7000;
async function startServer() {
  await ConnectDb();
  app.listen(PORT, (req, res) => {
    console.log("Server is running on port", PORT);
  })
}

startServer();