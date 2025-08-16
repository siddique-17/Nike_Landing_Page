import React from 'react';
import Slider from "react-slick";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import './SportsSlider.css';
import video1 from "/src/assets/video/bg1.mp4";
const shoes = [
  {
    id: 1,
    name: "Nike Air Force 1 '07",
    category: "Men's Shoes",
    price: "₹ 7,495.00",
    image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcR2ttAEYrPuT6DMkN5ffL24yeWjtu8Z-doZoRF6jBqxpa1t19-T4sVLIltPVnwP5lVQoCxDfwBhfgK4YBzNCs_gmeRTF83fq5j49I7W5KDSutpAe9cq1KHeIg"
  },
  {
    id: 2,
    name: "Nike Air Force 1 SP",
    category: "Men's Shoes",
    price: "₹ 12,795.00",
    image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcR2ttAEYrPuT6DMkN5ffL24yeWjtu8Z-doZoRF6jBqxpa1t19-T4sVLIltPVnwP5lVQoCxDfwBhfgK4YBzNCs_gmeRTF83fq5j49I7W5KDSutpAe9cq1KHeIg"
  },
  {
    id: 3,
    name: "Nike Pegasus 41",
    category: "Men's Road Running Shoes",
    price: "₹ 11,895.00",
    image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcR2ttAEYrPuT6DMkN5ffL24yeWjtu8Z-doZoRF6jBqxpa1t19-T4sVLIltPVnwP5lVQoCxDfwBhfgK4YBzNCs_gmeRTF83fq5j49I7W5KDSutpAe9cq1KHeIg"
  }
];

const CustomPrevArrow = (props) => {
  const { onClick } = props;
  return (
    <button className="custom-arrow custom-prev" onClick={onClick}>
      <ChevronLeft size={50} />
    </button>
  );
};

const CustomNextArrow = (props) => {
  const { onClick } = props;
  return (
    <button className="custom-arrow custom-next" onClick={onClick}>
      <ChevronRight size={50} />
    </button>
  );
};

const SportsSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    nextArrow: <CustomNextArrow />,
    prevArrow: <CustomPrevArrow />,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } }
    ]
  };
  return (
    <div className="video-background">
      <video autoPlay loop muted className="background-video">
        <source src={video1} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="slider-container">
        <h1 className="title">Trending Now: Triple Black</h1>
        <Slider {...settings}>
          {shoes.map(shoe => (
            <div key={shoe.id} className="product-card">
              <div className="image-container">
                <img src={shoe.image} alt={shoe.name} className="product-image" />
              </div>
              <div className="product-info">
                <p className="product-name">{shoe.name}</p>
                <p className="product-category">{shoe.category}</p>
                <p className="product-price">MRP : {shoe.price}</p>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default SportsSlider;
