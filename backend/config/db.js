import mongoose from "mongoose";

const connectDB = async () => {
  try {
    mongoose.set("strictQuery", true);

    const conn = await mongoose.connect(process.env.MONGO_URI, {
      autoIndex: true,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });

    console.log("======================================");
    console.log("✅ MongoDB Connected Successfully");
    console.log(`📌 Host : ${conn.connection.host}`);
    console.log(`📂 Database : ${conn.connection.name}`);
    console.log("======================================");
  } catch (error) {
    console.error("======================================");
    console.error("❌ MongoDB Connection Failed");
    console.error(error.message);
    console.error("======================================");
    process.exit(1);
  }
};

export default connectDB;