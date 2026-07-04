const mongoose=require("mongoose");

try{
    mongoose.connect("").
    then(()=>console.log("database connected successfully")).
    catch(error=>console.error("database not copnnected bro.."))
}
catch(error){
    console.error(error.message)
}
export default mongoose;