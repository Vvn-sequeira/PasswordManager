import React, { useState } from "react";
import "./Style/Hero.css";
import axios from "axios";
import { useSnackbar } from "notistack";


const apiURL = process.env.REACT_APP_API_URL;
export default function Card({
  Filter,
  Platform,
  Datee,
  deleteFn,
  ID,
}) {
   const { enqueueSnackbar } = useSnackbar();
  let [showPassword, setShowPassword] = useState(false);
  let [password, setPassword] = useState("Wait for a moment");
  
  const istDate = new Date(Datee)
    .toLocaleDateString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "2-digit",
      year: "2-digit",
    })
    .replace(/\//g, "-");


  const Show = async(id)=>{
    console.log("triggerd");

    try {
          const res = await axios.get(`${apiURL}/api/v1/data/ShowPass/${id}` , {
        withCredentials: true 
      })
      setPassword(res.data.Pass);
       enqueueSnackbar("Decrypted  Successfully !!", { variant: "success" });
    } catch (error) {
       enqueueSnackbar("Please try again !", {
        variant: "warning",
      });
    }
  }
         


  return (
    <div className="custom_card">
      <p className="platform"> {Filter} </p>
      <p className="infoo mb-2">{Platform}</p>
      <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
        <input
          className="password"
          type={showPassword ? "text" : "password"}
          value={password}
          readOnly
        />
        <button
          type="button"
          className="btn"
          onClick={() => {
            setShowPassword(!showPassword);
            showPassword !== true ? Show(ID) : console.log("hide it ") ;
          }}
        >
          {showPassword ? "Hide" : "Show"}
        </button>
      </div>

      <p className="date">
        <span style={{ fontSize: "11px", marginRight: "9px " }}>
          Last Updated :
        </span>
        {istDate}{" "}
        <span
          onClick={deleteFn}
          style={{ color: "red", marginLeft: "8px", cursor: "pointer" }}
        >
          {" "}
          Delete
        </span>{" "}
      </p>
    </div>
  );
}
