import mongoose from "mongoose";

const connectDb = async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log('mongo db connected successfully')
    }
    catch(err){
      console.log("mongo db error: ",err);
      
    }
}
export default connectDb