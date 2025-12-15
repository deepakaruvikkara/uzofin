import React, { useEffect, useRef } from "react";
import Card from "./Card";
import { cardData } from "./CardData";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./industry-standard.scss";

const CardsSection: React.FC = () => {
  const sliderSettings = {
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "126px",
    autoplay: true,
    autoplaySpeed: 2000, // continuous
    speed: 7000,
    // cssEase: "cubic-bezier(0.25, 1, 0.5, 1)",
    cssEase: "ease",
    arrows: false,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
          centerPadding: "26px",
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
          centerPadding: "26px",
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 1,
          centerPadding: "26px",
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerPadding: "26px",
        },
      },
    ],
  };

  return (
    <div className="industry-standards">
      <header className="header">
        <h3 className="support-text">24/7 support</h3>
        <h2 className="title">
          Industry <span className="gradient-text-5">Standard</span>
        </h2>
      </header>

      <div className="scroller">
        <Slider {...sliderSettings} className="cards-wrapper">
          {cardData.map((card) => (
            <div className="card-slide" key={card.id}>
              <Card card={card} />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default CardsSection;
