import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./latestWork.css";
import { BsArrowUpRight } from "react-icons/bs";

const works = [
  {
    id: 1,
    image: "/images/work1.jpg",
    title: "Analytics & Marketing Intelligence",
    category: "Marketing Strategy",
  },
  {
    id: 2,
    image: "/images/work2.jpg",
    title: "Creative Business Planning",
    category: "Business Consulting",
  },
  {
    id: 3,
    image: "/images/work3.jpg",
    title: "Corporate Strategy Meeting",
    category: "Strategy",
  },
  {
    id: 4,
    image: "/images/work4.jpg",
    title: "Design Thinking Workshop",
    category: "Creative Design",
  },
];

export default function LatestWorkSlider() {
  const settings = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 640,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <section className="Container py-16">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="flex items-center justify-between mb-8 border">
          <h2 className="text-2xl md:text-4xl font-medium text-[#19324D]">
            Our Latest Work: <br />
            <span className="font-semibold">Where Strategy Meets Success</span>
          </h2>
        </div>

        {/* Slider */}
        <Slider {...settings}>
        {works.map((item, index) => (
            <div key={item.id} className="px-3">
            <div className="group relative h-[320px] rounded-2xl overflow-hidden bg-slate-200">

            {/* Image */}
            <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            style={{
                objectPosition: "80% 20%", // right + top
            }}
            />

            {/* Gradient Overlay */}
            <div
            className={`absolute inset-0 transition-opacity duration-300
                ${
                index === 0
                    ? "opacity-100"
                    : "opacity-0 group-hover:opacity-100"
                }`}
            style={{
                background:
                "linear-gradient(20deg, rgba(18,42,66,0.95) 0%, rgba(18,42,66,0.6) 40%, rgba(18,42,66,0) 70%)",
            }}
            />

        {/* Content */}
        <div
          className={`absolute bottom-6 left-6 right-6 text-white transition-all duration-300
            ${
              index === 0
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0"
            }`}
        >
          <h4 className="text-base font-semibold leading-snug">
            {item.title}
          </h4>

          <div className="mt-4 flex items-center justify-between">
            <p className="text-sm text-slate-200">
              {item.category}
            </p>

            <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center backdrop-blur">
              <BsArrowUpRight className="w-4 h-4" />
            </span>
          </div>
        </div>

      </div>
    </div>
  ))}
        </Slider>

      </div>
    </section>
  );
}
