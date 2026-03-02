"use client";
import React from "react";

// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

import Image from "next/image";
import { Navigation, Autoplay } from "swiper/modules";

const HomeSlider = () => {
  return (
    <div className="homeSlider">
        <div className="container">
             <Swiper
        navigation={true}
        modules={[Navigation, Autoplay ]}
        className="mySwiper"
      >
   
        <SwiperSlide>
          <div className="item">
            <Image
              src={"/silider.png"}
              alt="slide1"
              width={1344}
              height={514}
              className="w-full"
            />
          </div>
        </SwiperSlide>

         <SwiperSlide>
          <div className="item">
            <Image
              src={"/silider.png"}
              alt="slide1"
              width={1344}
              height={514}
              className="w-full"
            />
          </div>
        </SwiperSlide>


         <SwiperSlide>
          <div className="item">
            <Image
              src={"/silider.png"}
              alt="slide1"
              width={1344}
              height={514}
              className="w-full"
            />
          </div>
        </SwiperSlide>
      </Swiper>
        </div>
    
    </div>
  );
};

export default HomeSlider;



// "use client";
// import React from "react";

// import { Swiper, SwiperSlide } from "swiper/react";
// import "swiper/css";
// import "swiper/css/navigation";

// import Image from "next/image";
// import { Navigation, Autoplay } from "swiper/modules";

// const HomeSlider = () => {
//   return (
//     <div className="homeSlider py-6 relative">
//       <div className="container mx-auto px-4">
//         <Swiper
//           navigation={true}
//           loop={true}
//           speed={1000}
//           autoplay={{
//             delay: 3000,
//             disableOnInteraction: false,
//           }}
//           modules={[Navigation, Autoplay]}
//           className="homeSwiper rounded-2xl overflow-hidden"
//         >
//           {/* Slide 1 */}
//           <SwiperSlide>
//             <Image
//               src="/banner1.jpg"
//               alt="slide1"
//               width={1344}
//               height={514}
//               className="w-full h-[400px] object-cover"
//             />
//           </SwiperSlide>

//           {/* Slide 2 */}
//           <SwiperSlide>
//             <Image
//               src="/banner2.jpg"
//               alt="slide2"
//               width={1344}
//               height={514}
//               className="w-full h-[400px] object-cover"
//             />
//           </SwiperSlide>

//           {/* Slide 3 */}
//           <SwiperSlide>
//             <Image
//               src="/banner3.jpg"
//               alt="slide3"
//               width={1344}
//               height={514}
//               className="w-full h-[400px] object-cover"
//             />
//           </SwiperSlide>
//         </Swiper>
//       </div>

//       {/* Small Arrow Style */}
//       <style jsx global>{`
//         .homeSwiper .swiper-button-next,
//         .homeSwiper .swiper-button-prev {
//           width: 35px;
//           height: 35px;
//           background: white;
//           border-radius: 50%;
//           box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
//         }

//         .homeSwiper .swiper-button-next:after,
//         .homeSwiper .swiper-button-prev:after {
//           font-size: 14px;
//           font-weight: bold;
//           color: #111;
//         }

//         .homeSwiper .swiper-button-next:hover,
//         .homeSwiper .swiper-button-prev:hover {
//           background: #16a34a;
//         }

//         .homeSwiper .swiper-button-next:hover:after,
//         .homeSwiper .swiper-button-prev:hover:after {
//           color: white;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default HomeSlider;