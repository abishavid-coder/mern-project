import React, { useRef } from "react";
import Navbar from "../components/Navbar";
import Carousel from "../components/Carousel";
import DepartmentCard from "../components/DepartmentCard";
import Footer from "../components/Footer";
import OurServices from "../components/OurServices";
import Achievements from "../components/Achievements";

function Home() {
  const topRef = useRef(null);

  return (
    <div ref={topRef}>
      <Navbar scrollToTop={() => topRef.current?.scrollIntoView({ behavior: "smooth" })} />
      <Carousel />
      <DepartmentCard />
      <OurServices/>
      <Achievements/>
      <Footer />
    </div>
  );
}

export default Home;
