import mongoose from "mongoose";
import "dotenv/config"

const dbConnector = async () => {
    try{
       await mongoose.connect(process.env.MONGODB_URI)
        .then(()=> console.log("The database has been succesfully connected!"))
    }
    catch(err){
        console.log(err)
    }
}

export default dbConnector