// import mongoose from "mongoose";

// export const connectDB = async ()=>{
//     await mongoose.connect('mongodb+srv://tanvideshmukh999_db_user:book12345@cluster0.nafsj0k.mongodb.net/BookSeller').then(()=>console.log('DB CONNECTED'))
// }

import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("DB Connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

export default connectDB;
