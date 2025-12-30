import { FaCode } from "react-icons/fa6";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./slider.css";

const data = [
  {
    id: 1,
    title: "Analytics & Marketing Intelligence",
    category: "Marketing Strategy",
    para: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ex, quasi!",
    icon: FaCode,
    label: "READ MORE",
  },
  {
    id: 2,
    title: "Digital Campaign",
    category: "Digital Marketing",
    para: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ex, quasi!",
    icon: FaCode,
    label: "READ MORE",
  },
  {
    id: 3,
    title: "Brand Development",
    category: "Branding",
    para: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ex, quasi!",
    icon: FaCode,
    label: "READ MORE",
  },
  {
    id: 4,
    title: "Creative Solutions",
    category: "Design",
    para: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ex, quasi!",
    icon: FaCode,
    label: "READ MORE",
  },
  {
    id: 5,
    title: "Industry Insights",
    category: "Expert Opinions",
    para: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ex, quasi!",
    icon: FaCode,
    label: "READ MORE",
  },
  {
    id: 6,
    title: "Strategic Vision",
    category: "Perspective",
    para: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ex, quasi!",
    icon: FaCode,
    label: "READ MORE",
  },
  {
    id: 7,
    title: "Engaging Social",
    category: "Social Media",
    para: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ex, quasi!",
    icon: FaCode,
    label: "READ MORE",
  },
];

export default function Sliders() {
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
    <section>
      <div className="w-full bg-slate-200 flex flex-col items-center px-4 py-10 lg:py-20 lg:px-20 gap-6">
        <h1 className="text-xl lg:text-4xl font-bold text-center mb-6">
          Our Latest Work: Where Strategy Meets Success
        </h1>

        <div className="w-full p-6">
          <Slider {...settings}>
            {data.map((item) => (
              <div key={item.id} className="slider-box mt-8">
                <div className="slider-card">
                  {/* Icon */}
                  <div className="icon-box">
                    <item.icon className="w-[45px] h-[45px]" />
                  </div>

                  {/* Content */}
                  <div className="content">
                    <h3 className="title">{item.title}</h3>
                    <p className="para">{item.para}</p>
                    <button className="read-btn text-sm md:text-xl">{item.label}</button>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}
