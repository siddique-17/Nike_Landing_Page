import React from 'react';
import './MemberBenefits.css';
import img1 from "../../assets/product1.png";
import img2 from "../../assets/product2.png";
import img3 from "../../assets/product3.png";
import img4 from "../../assets/product4.png";
import img5 from "../../assets/product5.png";
import img6 from "../../assets/product6.png";
import img7 from "../../assets/product7.png";
import videoBg from "../../assets/video/clip2.mp4";
import Slider from 'react-slick';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const NextArrow = ({ onClick }) => (
  <div className="custom-next" onClick={onClick}>
    <ChevronRight size={40} />
  </div>
);

const PrevArrow = ({ onClick }) => (
  <div className="custom-prev" onClick={onClick}>
    <ChevronLeft size={40} />
  </div>
);

const MemberBenefits = () => {
  const benefitsData = [
    { category: "WOMERO 5", buttonText: "Shop", image: img1 },
    { category: "W2K", buttonText: "Shop", image: img2 },
    { category: "MECTON", buttonText: "Shop", image: img3 },
    { category: "AIR MAX DN", buttonText: "Shop", image: img4 },
    { category: "PEGAUS 41", buttonText: "Shop", image: img5 },
    { category: "BLAZER", buttonText: "Shop", image: img6 },
    { category: "AIR FORCE 1", buttonText: "Shop", image: img7 }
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
    <div className="member-benefits">
    
      <video autoPlay loop muted className="background-video">
        <source src={videoBg} type="video/mp4" />
      </video>

      <div className="overlay"></div>

      <div className="content">
        <h2 className="title">Shop By Icons</h2>
        <div className="slider-container">
          <Slider {...settings}>
            {benefitsData.map((benefit, index) => (
              <div key={index} className="product-card">
                <div className="image-container">
                  <img src={benefit.image} alt={benefit.category} className="product-image" />
                </div>
                <div className="product-info">
                  <div className="product-category">{benefit.category}</div>
                  <button className="shop-button">{benefit.buttonText}</button>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default MemberBenefits;
