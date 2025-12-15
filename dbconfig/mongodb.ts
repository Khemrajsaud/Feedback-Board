// import mongoose from "mongoose";



// export async function connect(){
   
//     try {
//       mongoose.connect(process.env.MONGO_URI);
//       const connection = mongoose.connection;
//       connection.on('connect', ()=>{
//         console.log("mongodb successfully connection!");
        
//       })

//       connection.on('error', (err)=>{
//         console.log("moingodb not connected"+err);
//         process.exit();
        
//       })
//     } catch (error) {
//         console.log("something wen wrong !");
//         console.log(error);
        
        
        
//     }
// }



import mongoose from "mongoose";

const connectToDB = async () => {
  const connectionUrl ="mongodb+srv://username:eOGZjio7R4cX1oWL@cluster0.skreq2g.mongodb.net/";
    
  mongoose
    .connect(connectionUrl)
    .then(() => console.log("blog database connection is sucessfull"))
    .catch((error) => console.log(error));
};

export default connectToDB;