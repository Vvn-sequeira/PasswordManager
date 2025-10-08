import { Router  } from "express";
import { userLogin , userSignup , protectedData , userLogout } from "../Controler/User.controler.js";
const router = Router();

router.route("/login").post(userLogin)
router.route("/signup").post(userSignup) 
router.route("/protectedData").get(protectedData) 
router.route("/userlogout").get(userLogout) 

export default router ; 