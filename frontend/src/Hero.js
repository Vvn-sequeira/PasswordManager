import React from "react";
import "./Style/Hero.css";
import Card from "./Card";
export default function Hero() {
  return (
    <div className="container">
      <div className="container-box">
        <div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4">
          <div class="col">
            <Card></Card>
          </div>
          <div class="col">
            <Card></Card>
          </div>
          <div class="col">
            <Card></Card>
          </div>
          <div class="col">
            <Card></Card>
          </div>
        </div>
      </div>
    </div>
  );
}
