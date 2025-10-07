import { Router  } from "express";
import { userLogin , userSignup } from "../Controler/User.controler.js";
const router = Router();

router.route("/login").post(userLogin)
router.route("/signup").post(userSignup) 

export default router ; 