import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import cookieParser from "cookie-parser";
import httpStatus from "http-status";
import User from "../Modules/User.model.js";

const userLogin = async (req, res) => {
  let datas = req.body;
  if (!datas.email || !datas.password) {
    console.log("the info is missing ");
    return res.status(400).json({ message: " Please provide correct INFO " });
  }

  try {
    const isUserExisting = await User.findOne({ email: datas.email });
    if (!isUserExisting) {
      console.log("the user Doesn't exist ");
      return res
        .status(httpStatus.NOT_FOUND)
        .json({ message: "the user Doesn't exist !! please SignUp " });
    }

    const isTrue = await bcrypt.compare(
      datas.password,
      isUserExisting.password
    );
    if (isTrue) {
      let cookieToken = jwt.sign(
        { email: isUserExisting.email, username: isUserExisting.username , ID : isUserExisting._id  },
        process.env.SECRET_KEY
      );
    //  console.log("the Encrypted values : " , cookieToken);
      isUserExisting.token = cookieToken;
      await isUserExisting.save();

      res.cookie("token", cookieToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
        maxAge: 1000 * 60 * 60 * 24,
      });

      return res
        .status(httpStatus.OK)
        .json({ message: "Successfully Logged In " });
    } else {
      return res.status(401).json({ message: "Invalid Credentials " });
    }
  } catch (error) {
    res.status(400).json({ message: "Please try again Later !" });
  }
};

const userSignup = async (req, res) => {
  // console.log(1);
  let datas = req.body;
  if (!datas.username || !datas.email || !datas.password) {
    console.log("the info is missing ");
    return res.status(400).json({ message: " Please provide correct INFO " });
  }

  try {
    const isUserExisting = await User.findOne({ email: datas.email });
    if (isUserExisting) {
      console.log("the user already existing ");
      return res
        .status(httpStatus.FOUND)
        .json({ message: "user allready existing!! please Login " });
    }

    const hashPass = await bcrypt.hash(datas.password, 10);

    const newUser = User({
      username: datas.username,
      email: datas.email,
      password: hashPass,
    });

    await newUser.save();

    return res
      .status(httpStatus.CREATED)
      .json({ message: "The user has been created ! " });
  } catch {
    (e) => res.status(400).json({ message: "please try again later " });
  }
};

const protectedData = async(req , res) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ error: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    res.json({ message: "Token decoded successfully", user: decoded });
    // console.log("the Token value after verifying : " , decoded);
  } catch (err) {
    console.error("JWT decode error:", err);
    res.status(403).json({ error: "Invalid or expired token" });
  }
};
 const userLogout = (req, res) => {
  res.clearCookie('token', {
    httpOnly: true,
    secure: false, // set to true if using HTTPS
    sameSite: 'Lax'
  });
  res.json({ message: 'Logged out successfully' });
}


export { userLogin, userSignup , protectedData , userLogout};
