import mongoose, { Schema } from "mongoose";
import User from "./User.model.js";
const DatasSchema = new Schema({
  filter: {
    type: String,
    required: true,
  },
  platform: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  email : {
     type : String ,
     
  }
});

const Datas = mongoose.model("data", DatasSchema);
export default Datas;
