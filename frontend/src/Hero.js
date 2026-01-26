import React from "react";
import "./Style/Hero.css";
import Card from "./Card";
import { useEffect } from "react";
import axios from "axios";
import { useState } from "react";
import { useSnackbar } from "notistack";

const apiURL = process.env.REACT_APP_API_URL;

export default function Hero() {
  const [data, setData] = useState([]);
  const { enqueueSnackbar } = useSnackbar();
  useEffect(() => {
    const getdata = async () => {
      try {
        let res = await axios.get(`${apiURL}/api/v1/data/getData`, {
          withCredentials: true,
        });
        setData(res.data.data);
        console.log(res.data.data);
      } catch (error) {
        enqueueSnackbar("Something went wrong ,while fethcing the data !", {
          variant: "warning",
        });
      }
    };

    getdata();
  }, []);

  // Delete
  const deleteFn = async (id) => {
    try {
      await axios.delete(`${apiURL}/api/v1/data/delete/${id}`, {
        withCredentials: true,
      });
      setData((prevData) => prevData.filter((item) => item._id !== id));
      enqueueSnackbar("Deleted Successfully !!", { variant: "success" });
    } catch (error) {
      enqueueSnackbar("Delete Failed ,  Please try again later !", {
        variant: "warning",
      });
    }
  };



  return (
    <div className="container">
      <div className="container-box">
          {data.map((card) => (
              <Card
                key={card._id}
                Filter={`${card.filter}`}
                Platform={`${card.platform}`}
                Datee={`${card.date}`}
                deleteFn={() => deleteFn(card._id)}
                ID={card._id}
              ></Card>
          ))}
      </div>
    </div>
  );
}
