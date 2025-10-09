import React, { useState } from "react";
import "./Style/Userinfo.css";
import axios from "axios";
import { useSnackbar } from "notistack";
 
const apiURL = process.env.REACT_APP_API_URL;
export default function Userinfo() {
  const { enqueueSnackbar } = useSnackbar();
  let [selected, setSelected] = useState(1);
  let [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  });
  let [signupForm, setSignupForm] = useState({
    email: "",
    password: "",
    username: "",
  });

  let clearLoginForm = () => {
    setLoginForm({
      email: "",
      password: "",
    });
  };
  let clearSignupForm = () => {
    setSignupForm({
     email: "",
    password: "",
    username: "",
    });
  };

  let submitLogininfo = async (e) => {
    e.preventDefault();
    try {
     
      const res = await axios.post(`${apiURL}/api/v1/user/login`, loginForm, {
        withCredentials: true,
      });
       console.log("res",res);
      enqueueSnackbar("user Logged In Successfully !!", { variant: "success" });
      setTimeout(() => {
        window.location.href = "/PasswordManager";
      }, 1000);
      clearLoginForm();
    } catch (error) {
      console.log(error);
      enqueueSnackbar("Something went wrong , Please try again later !", {
        variant: "warning",
      });
    }
  };
  let submitSignupinfo = async (e) => {
    e.preventDefault();
    try {
      console.log("Singup");
      const res = await axios.post(`${apiURL}/api/v1/user/signup`, signupForm, {
        withCredentials: true,
      });
      enqueueSnackbar("user Registered Successfully !! please Log In now", {
        variant: "success",
      });
      setSelected(1);
      clearSignupForm();
    } catch (error) {
      enqueueSnackbar("Something went wrong , Please try again later !", {
        variant: "warning",
      });
    }
  };

  let loginOnClick = (e) => {
    setLoginForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  let signupOnclick = (e) => {
    setSignupForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="Userinfo">
      <div className="options">
        <p
          onClick={() => setSelected(1)}
          className={selected === 1 ? "selected-options active" : "hi"}
        >
          LogIn
        </p>
        <p
          onClick={() => setSelected(0)}
          className={selected === 0 ? "selected-options2 " : "hi"}
        >
          {" "}
          SignUp
        </p>
      </div>

      {selected === 1 ? (
        <div className="form">
          <div className="mb-3">
            <input
              name="email"
              value={loginForm.email}
              onChange={loginOnClick}
              type="email"
              className="form-control p-3"
              id="LoginEmail"
              placeholder="name@example.com"
            ></input>
          </div>
          <div className="mb-3">
            <input
              name="password"
              value={loginForm.password}
              onChange={loginOnClick}
              type="password"
              className="form-control p-3"
              id="loginPassword"
              placeholder="Password"
            ></input>
          </div>
          <button
            onClick={submitLogininfo}
            className="btn btn-primary mt-3"
            style={{ width: "100%" }}
          >
            Regester yourself{" "}
          </button>
        </div>
      ) : (
        <div className="form">
          <div className="input-group">
            <span className="input-group-text" id="visible-addon">
              @
            </span>
            <input
              onChange={signupOnclick}
              name="username"
              value={signupForm.username}
              type="text"
              className="form-control p-3"
              placeholder="Username"
              aria-label="Username"
              aria-describedby="visible-addon"
            ></input>
          </div>
          <div className="mb-3">
            <input
              name="email"
              value={signupForm.email}
              onChange={signupOnclick}
              type="email"
              className="form-control p-3 mt-3"
              id="signupEmail"
              placeholder="name@example.com"
            ></input>
            <input
              name="password"
              value={signupForm.password}
              onChange={signupOnclick}
              type="Password"
              className="form-control mt-3 p-3"
              id="SignUppassword"
              placeholder="Password"
            ></input>
            <button
              onClick={submitSignupinfo}
              className="btn btn-primary mt-3"
              style={{ width: "100%" }}
            >
              Regester yourself{" "}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
