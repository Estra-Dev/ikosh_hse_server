import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("momgoose connected");
  } catch (error) {
    console.log(error);

    process.exit(1);
  }
};

export default connectDB;
