import React from "react";
import Navbar from "./Navbar";
import Filter from "./Filter";
import Hero from "./Hero";
import Footer from "./Footer";
import CollectData from "./CollectData";
export default function Home() {
  const [refresh, setRefresh] = React.useState(false);

  // Toggle function to trigger re-fetches
  const toggleRefresh = () => {
    setRefresh((prev) => !prev);
  };

  return (
    <div>
      <Navbar></Navbar>
      <CollectData toggleRefresh={toggleRefresh}></CollectData>
      <Filter></Filter>
      <Hero refresh={refresh} toggleRefresh={toggleRefresh}></Hero>
      <Footer></Footer>
    </div>
  );
}
