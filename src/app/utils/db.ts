import mongoose from "mongoose";
import config from "../config/dotenv.config.js";

const connectDDB = async () => {
  try {
    mongoose.connect(config.mongoUri);
    console.log('database connected succesfully')
  } catch (error: any) {
    console.log("db not connected");
    console.log(error);
  }
};

export default connectDDB;
