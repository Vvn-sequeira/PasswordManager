import React, { useState } from "react";
import "./Style/Hero.css";
export default function Card() {
  let [showPassword, setShowPassword] = useState(false);
  return (
    <div className="custom_card">
      <p className="platform"> E-mail </p>
      <p className="info">Svivianmarcel@gmail.com</p>
      <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
        <input
          className="password"
          type={showPassword ? "text" : "password"}
          value="vivian"
          readOnly
        />
        <button
          type="button"
          className="btn"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? "Hide" : "Show"}
        </button>
      </div>

      <p className="date">Last Updated : 12/23/2342</p>
    </div>
  );
}
