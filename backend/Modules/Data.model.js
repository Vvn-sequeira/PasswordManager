import mongoose , {Schema} from "mongoose";

const DatasSchema = new Schema({
     filter : {
        type : String ,
        required : true 
     },
     keyword : {
        type : String ,
        required : true 
     },
     value : {
         type : String ,
         required : true 
     },
     date: {
         type : Date,
         default : Date.now
     }
})

const Datas = mongoose.model("data" , DatasSchema);
export default Datas ;