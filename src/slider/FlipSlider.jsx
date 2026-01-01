import Slider from "react-slick";

import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import { sliderData } from "../constant/slider";

export default function FlipSlider() {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 600,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <div className="flip-slider">
      <Slider {...settings}>
        {sliderData.map((item, i) => (
          <div key={i}>
            <div className="slide-3d">
              <div className="group relative overflow-hidden">
                <img
                  src="/frame-1.png"
                  className="w-full block object-cover transition-transform duration-500 group-hover:scale-105 relative z-1"
                />

                {/* Hover Gradient */}
                <div
                  className="absolute top-0 left-0 size-full opacity-0 group-hover:opacity-100 bg-amber-300 z-2 transition duration-300"
                  style={{
                    background:
                      "linear-gradient(26.33deg, rgba(25,50,77,1), rgba(58,116,179,0) 64%)",
                  }}
                />

                {/* Text */}
                <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 z-3 transition">
                  <h4 className="text-white text-sm font-semibold">
                    {item.title}
                  </h4>
                  <p className="text-gray-200 text-xs mt-1">{item.category}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
