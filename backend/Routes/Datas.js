import { Router } from "express";
import {CollectData,  getData , deleteData , ShowPass} from "../Controler/Data.controler.js"

const routes = Router();


routes.route("/collectData").post(CollectData);
routes.route("/getData").get(getData);
routes.route("/delete/:id").delete(deleteData);
routes.route("/ShowPass/:id").get(ShowPass);


export default routes ;