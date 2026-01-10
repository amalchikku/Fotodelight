import React from "react";
import NavBar from "./Pages/NavBar";
import Hero from "./Pages/Hero";
import About from "./Pages/About";
import Service from "./Pages/Service";
import Grid from "./Pages/Grid";
import Contacts from "./Pages/Contacts";
import Footer from "./Pages/Footer";

export default function App() {
  return (
    <div className="font-sans scroll-smooth ">
      
      <NavBar />
      <Hero />
      <About />
      <Service />
      <Grid />
      <Contacts />
      <Footer />
    </div>
  );
}
