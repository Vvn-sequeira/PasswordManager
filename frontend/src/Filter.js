import React from "react";
import "./Style/Navbar.css";
import { Link } from "react-router-dom";

export default function Filter() {
  const filters = [ "email",
  "social",
  "bank",
  "wallet",
  "app",
  "web",
  "cloud",
  "wifi",
  "device",
  "admin",
  "game",
  "stream",
  "shop",
  "vpn",
  "server",
  "db",
  "edu",
  "work",
  "backup",
  "iot"
];

  const handleFilter = (type) => {
  console.log("Selected filter:", type);
  // Fetch or filter data based on `type`
};
  return (
    <div className="container">
      <div className="Filterbar">
    <button type="button" class="btn">E-mail</button>
    <button type="button" class="btn">Web</button>
    <button type="button" class="btn">APP</button>
    <button type="button" class="btn">Lock</button>
        <Link
          data-bs-toggle="collapse"
          data-bs-target="#collapseExample"
          aria-expanded="false"
          aria-controls="collapseExample"
        >
          Others
        </Link>
      </div>

      <div class="collapse" id="collapseExample">
        <div class="card card-body">
          <div className="DropdownFilterbar">
            {filters.map((type) => (
              <button
                key={type}
                type="button"
                className="btn"
                onClick={() => handleFilter(type)}
              >
                {type}
              </button>
            ))}
          </div>{" "}
        </div>
      </div>
    </div>
  );
}
