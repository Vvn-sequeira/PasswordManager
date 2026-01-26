import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Style/CollectData.css";
import { useSnackbar } from "notistack";
import axios from "axios";
import Dropdown from "react-bootstrap/Dropdown";
import "bootstrap/dist/css/bootstrap.min.css";

const apiURL = process.env.REACT_APP_API_URL;
export default function CollectData({ toggleRefresh }) {
  const { enqueueSnackbar } = useSnackbar();
  let [signupForm, setSignupForm] = useState({
    platform: "",
    password: "",
    filter: "",
  });

  let submitSignupinfo = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${apiURL}/api/v1/data/collectData`, signupForm, {
        withCredentials: true,
      });
      enqueueSnackbar("The Infomation is Stored Safely", {
        variant: "success",
      });
      if (toggleRefresh) toggleRefresh(); // Trigger refresh in parent
      clearSignupForm();
    } catch (error) {
      enqueueSnackbar(error.response.data.message,{
        variant: "warning",
      });
    }
  };

  let signupOnclick = (e) => {
    setSignupForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  let clearSignupForm = () => {
    setSignupForm({
       platform: "",
    password: "",
    filter: "",
    });
  };

  const filters = [
    "email",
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
    "iot",
  ];

    const handleSelect = (eventKey) => {
    const value = filters[eventKey];
   setSignupForm((prev)=> ( {...prev , filter: value }))
    console.log('Selected filter:', value);
  };


  return (
    <div className="container CollectDataContainer">
      <div className="Manager-bar ">
        <h4>Manage your Password </h4>

        <p
          data-bs-toggle="collapse"
          data-bs-target="#CollapseForColletData"
          aria-expanded="false"
          aria-controls="collapseExample"
          className="plusIcon"
        >
          +
        </p>
      </div>

      <div className="collapse" id="CollapseForColletData">
        <div className="card card-body">
          <div className="DropdownFilterbar">
            <div className="form">
              <div className="input-group">
                <input
                  onChange={signupOnclick}
                  name="platform"
                  value={signupForm.platform}
                  type="text"
                  className="form-control p-3"
                  placeholder="Eg: example@G.com "
                  aria-label="Username"
                  aria-describedby="visible-addon"
                ></input>
              </div>
              <div className="mb-3">
                <input
                  name="password"
                  value={signupForm.password}
                  onChange={signupOnclick}
                  type="password"
                  className="form-control p-3 mt-3"
                  id="signupEmail"
                  placeholder="password"
                ></input>
              </div>

              {/* // Dropdonw  */}
              <Dropdown onSelect={handleSelect}>
                <Dropdown.Toggle variant="secondary" id="dropdown-basic" className="w-100">
                  Select Option
                </Dropdown.Toggle>

                <Dropdown.Menu
                  style={{ maxHeight: "250px", overflowY: "auto" , width: "100%" }}
                >
                  {filters.map((option, idx) => (
                    <Dropdown.Item defaultValue={"Web"} key={idx} eventKey={idx}>
                      {option}
                    </Dropdown.Item>
                  ))}
                </Dropdown.Menu>
              </Dropdown>

              {/* submit button */}
              <button
                onClick={submitSignupinfo}
                className="btn btn-primary mt-3"
                style={{ width: "100%" }}
              >
                Store it {" "}
              </button>
              
            </div>
          </div>{" "}
        </div>
      </div>
    </div>
  );
}
