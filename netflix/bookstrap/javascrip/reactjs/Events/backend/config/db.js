const mongoose=require('mongoose')


const connectDB=async () =>{
    try {
        const response=await mongoose.connect(process.env.MONGODB_URL)
        console.log("MongoDB connected")
    } catch (error) {
        console.log("MongoDB not connected",error)
    }
}

module.exports=connectDB;



















