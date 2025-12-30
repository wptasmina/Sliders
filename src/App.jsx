import { IoIosArrowRoundForward } from "react-icons/io";
import { FaPlay } from "react-icons/fa6";
import { motion } from "framer-motion";
import Sliders from "./slider/Slider";
import LatestWorkSlider from "./slider/LatestWorkSlider";

function App() {

  return (
    <>
        <section className="hero-section relative py-16 flex justify-center items-center bg-[url('/circle-bg.svg')] bg-no-repeat bg-cover">
        <img
          className="absolute left-[100px] top-[100px]"
          src="/public/circle.svg"
          alt=""
        />
        <img
          className="absolute left-0 mx-auto right-0 bottom-[20px]"
          src="/public/circle.svg"
          alt=""
        />
        <div className="container mx-auto px-2 md:px-5">
          <h1 className="text-[#19324D] mx-auto max-w-[830px] text-center text-[65px] font-bold">
            Powering Brands Through{" "}
            <span className="text-[#C4EE18]">Smart Digital Solutions</span>
          </h1>
          <p className="max-w-[500px] text-[#5F758C] text-center mx-auto text-base md:text-lg">
            We are a results-driven digital agency dedicated to helping brands
            grow in today’s fast-changing world.
          </p>

          <div className="cta-btn w-fit mx-auto mt-5 md:mt-8 flex items-center gap-5">
            <div className="btn-bg bg-[#C4EE18] px-5 py-2.5 rounded-tl-xl rounded-sm w-fit flex items-center gap-1.5">
              Discover More{" "}
              <span className="bg-white p-1 rounded-sm">
                <IoIosArrowRoundForward />
              </span>
            </div>
            <div className="btn-transparent flex items-center px-5 py-2.5 gap-1.5">
              <span>
                <FaPlay size={22} />
              </span>{" "}
              How It’s Work
            </div>
          </div>
          <br />

          {/* image-frame  */}
          
          <div className="image-frame min-h-[450px] max-w-[1230px] mx-auto relative mt-16 w-full">
            <motion.img
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="absolute left-0 max-h-[200px] bottom-[50px]"
              src="/public/frame-1.png"
              alt=""
            />
            <motion.img
              initial={{ opacity: 0, y: -80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="absolute max-h-[350px] left-[168px]"
              src="/public/frame-2.png"
              alt=""
            />
            <motion.img
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="absolute top-[-25px] max-h-[390px] left-[396px]"
              src="/public/frame-3.png"
              alt=""
            />
            <motion.img
              initial={{ opacity: 0, y: -80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="absolute max-h-[380px] top-[40px] right-[402px]"
              src="/public/frame-4.png"
              alt=""
            />
            <motion.img
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="absolute max-h-[420px] right-[178px]"
              src="/public/frame-5.png"
              alt=""
            />
            <motion.img
              initial={{ opacity: 0, y: -80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="absolute max-h-[200px] top-0 bottom-0 my-auto right-0"
              src="/public/frame-6.png"
              alt=""
            />
          </div>
        </div>
      </section>

      <div className="py-10">
        <img className="mx-auto -skew-x-3 duration-200" src="/frame-1.png" alt="" />
      </div>

      <div className="py-10">
        <img className="mx-auto skew-y-6 hover:-skew-x-6 duration-200 group-hover:scale-105" src="/frame-1.png" alt="" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

  <div className="group relative h-[320px] overflow-hidden rounded-xl">
    <img
      src="/frame-1.png"
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
    />

    {/* Hover Gradient */}
    <div
      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300"
      style={{
        background:
          "linear-gradient(26.33deg, rgba(25,50,77,1), rgba(58,116,179,0) 64%)",
      }}
    />

    {/* Text */}
    <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition">
      <h4 className="text-white text-sm font-semibold">
        Analytics & Marketing Intelligence
      </h4>
      <p className="text-gray-200 text-xs mt-1">
        Marketing Strategy
      </p>
    </div>
  </div>

</div>



      {/* Latest work  */}
     <div>
        <Sliders />
     </div>
    </>
  );
}

export default App;
