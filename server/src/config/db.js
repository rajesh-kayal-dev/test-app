import mongoose from "mongoose";

export const ConnectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB Connected.");
  } catch (error) {
    console.log("MongoDB Connection failed.");
    process.exit();
  }
};
