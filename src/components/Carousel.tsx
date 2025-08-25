import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

interface CarouselProps {
  images: string[];
}

const Carousel: React.FC<CarouselProps> = ({ images }) => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1
  };

  return (
    <Slider {...settings} aria-label="Image carousel">
      {images.map((image, index) => (
        <div key={index} className="p-2">
          <img src={image} alt={`Slide ${index + 1}`} className="w-full h-auto" />
        </div>
      ))}
    </Slider>
  );
};

export default Carousel;
