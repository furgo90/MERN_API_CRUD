import mongoose from "mongoose";

const connectDB = async () => {
   try {
      const connect = await mongoose.connect(
         "mongodb+srv://fuego:8YvYj4cYvwq7sMjU@cluster0.brk5nk2.mongodb.net/NODE_API_DB"
      );
      console.log("MongoDB Connected");
   } catch (error) {
      console.log("Error : ", error);
   }
};

export default connectDB;
