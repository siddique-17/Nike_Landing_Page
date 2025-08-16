import React from 'react';
import './ShopBySport.css';
import img1 from "../../assets/product10.png";
import img2 from "../../assets/product11.png";
import img3 from "../../assets/product12.png";
import bg2 from "../../assets/video/bg2.mp4"; 
import Slider from 'react-slick';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const NextArrow = ({ onClick }) => {
  return (
    <div className="custom-next" onClick={onClick}>
      <ChevronRight size={40} />
    </div>
  );
};
const PrevArrow = ({ onClick }) => {
  return (
    <div className="custom-prev" onClick={onClick}>
      <ChevronLeft size={40} />
    </div>
  );
};

const ShopBySport = () => {
  const sportsData = [
    { id: 1, sport: "Tennis", image: img1 },
    { id: 2, sport: "Yoga", image: img2 },
    { id: 3, sport: "Skateboarding", image: img3 },
    { id: 4, sport: "Tennis", image: img1 },
    { id: 5, sport: "Yoga", image: img2 },
    { id: 6, sport: "Skateboarding", image: img3 },
    { id: 7, sport: "Skateboarding", image: img3 }
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  return (
    <div className="shop-sports">
      <video autoPlay loop muted className="background-video">
        <source src={bg2} type="video/mp4" />
      </video>
      <div className="overlay"></div> 
      <div className="content">
        <div className="sports-header">
          <h2>Shop By Sport</h2>
        </div>
        <div className="slider-container">
          <Slider {...settings}>
            {sportsData.map(sport => (
              <div key={sport.id} className="sport-card">
                <div className="image-container">
                  <img src={sport.image} alt={sport.sport} className="product-image" />
                </div>
                <div className="product-info">
                  <div className="product-category">{sport.sport}</div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default ShopBySport;
