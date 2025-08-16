import React, { useState, useEffect } from "react";
import "./Home.css"; 
import Navbar1 from "../components/Navbar/Navbar";
import Navbar2 from "../components/Navbar/Navbar2";

import video1 from "../assets/video/clip1.mp4";
import video2 from "../assets/video/clip2.mp4";
import video3 from "../assets/video/clip3.mp4";
import SportsSlider from "../components/SportsSlider/SportsSlider";
import MemberBenefits from "../components/MemberBenifits/MemberBefinits";
import ShopBySport from "../components/ShopBySport/ShopBySport";
import Footer from "../components/Footer/Footer";



const videos = [video1, video2, video3];

export default function Home() {
  const [currentVideo, setCurrentVideo] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentVideo((prev) => (prev + 1) % videos.length);
    }, 5000); 

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-container">
      <Navbar1 />
      <Navbar2 />
      <div className="video-container">
        <video key={videos[currentVideo]} autoPlay muted loop className="video">
          <source src={videos[currentVideo]} type="video/mp4" />
        </video>
      </div>
      <div className="hero-section">
        <p>Introducing Nike 24.7 Collection</p>
        <h1>TAILORED FOR ALL-DAY COMFORT</h1>
        <p>A new collection featuring polished looks and a luxurious feel.</p>
        <button className="shop-btn">Shop</button>
      </div>
      <div className="img-div">
        <img src="https://www.nike.com/in/w/zoom-vomero-running-shoes-37v7jz7gee1zy7ok" alt="" />
      </div>
      <SportsSlider/>
      <MemberBenefits/>
      <ShopBySport/>
      <Footer/>
    </div>
  );
}
