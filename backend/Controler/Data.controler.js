import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import cookieParser from "cookie-parser";
import httpStatus from "http-status";
import Datas from "../Modules/Data.model.js";

const CollectData = async (req, res) => {
  console.log("entere the game ");
  const data = req.body;

  if (!data.filter || !data.platform || !data.password) {
    res
      .status(400)
      .json({ message: "Sorry we need a Little more Info from you " });
  }

  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ error: "No token provided" });
    }
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    // console.log("the Token value after verifying : ", decoded);

    const platformExist = await Datas.findOne({
      email: decoded.email,
      platform: data.platform,
    });

    if (platformExist) {
      res.status(409).json({
        message:
          "This Platform name is already exist in your PassowrdManger Please delete the old one ",
      });
    }
    // Ok store the Platform with the Password (Encrypted)
    // Encrypt the passsword
    let EncryptedPassword = jwt.sign(data.password, process.env.SECRET_KEY);
    // console.log("the Encrypted values : ", EncryptedPassword);

    // Save the data in DB
    let TempData = new Datas({
      filter: data.filter,
      platform: data.platform,
      password: EncryptedPassword,
      email: decoded.email,
    });

    await TempData.save();

    return res
      .status(httpStatus.OK)
      .json({ message: "The data has been Stored safely" });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message:
        "Opps! something went wrong from our End , please try again later ",
    });
  }
};

const getData = async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ error: "No token provided" });
    }
    const decoded = jwt.verify(token, process.env.SECRET_KEY);

    const datas = await Datas.find({ email: decoded.email });

    return res
      .status(httpStatus.OK)
      .json({ message: "data has been Shared ..", data: datas });
  } catch (error) {
    res.status(500).json({ message: "Songmehting went wrong while fetchi..." });
  }
};

const deleteData = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Datas.findByIdAndDelete(id);
    if (!deleted)
      return res.status(404).json({ success: false, message: "Not found" });
    res.status(200).json({ success: true, message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const ShowPass = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      res
        .status(httpStatus.NOT_FOUND)
        .json({ message: "the Info is not found " });
    }

    const data = await Datas.findById(id);
    const password = data.password;

    const decoded = jwt.verify(password, process.env.SECRET_KEY);

    return res
      .status(httpStatus.OK)
      .json({ message: "Decrypted", Pass: decoded });
  } catch (error) {
     res.status(500).json({ success: false, message: "Server error" });
  }
};

export { CollectData, getData, deleteData , ShowPass};
