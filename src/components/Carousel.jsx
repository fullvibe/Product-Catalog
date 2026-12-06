import React from "react";
import {
  CarouselProvider,
  Slider,
  Slide,
  ButtonBack,
  ButtonNext,
} from "pure-react-carousel";
import "pure-react-carousel/dist/react-carousel.es.css";

export default function Carousel({ images = [] }) {
  return (
    <CarouselProvider
      naturalSlideWidth={100}
      naturalSlideHeight={125}
      totalSlides={3}
    >
      <Slider className="product__carousel">
        {images.map((image, index) => (
          <Slide index={index} key={index}>
            <img src={image} alt="" />
          </Slide>
        ))}
      </Slider>
      <div className="slider-controls">
        <ButtonBack className="slider-btn">Back</ButtonBack>
        <ButtonNext className="slider-btn">Next</ButtonNext>
      </div>
    </CarouselProvider>
  );
}
