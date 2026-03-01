"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// import required modules
import { Navigation, Pagination } from "swiper/modules";
import Link from "next/link";

const CatSlider = () => {
  return (
    <div className="py-">
      <div className="container">
        <Swiper
          slidesPerView={10}
          spaceBetween={20}
          navigation={true}
       
          modules={[Navigation,]}
          className="mySwiper"
        >
          <SwiperSlide>
            <Link href={"/"} className="group">
            
            
            
            <div className="bg-white p-3 w-full rounded-md shadow-md flex items-center justify-center">
              <img src="/img1.png" alt="category" />
            </div>
            <h4 className="text-[15px] font-[600] text-center mt-3 text-gray-600  group-hover:text-primary">
              Fruits & Vegetables
            </h4>
            </Link>
          </SwiperSlide>

          <SwiperSlide>
            <Link href={"/"} className="group">
            
            
            
            <div className="bg-white p-3 w-full rounded-md shadow-md flex items-center justify-center">
              <img src="/img1.png" alt="category" />
            </div>
            <h4 className="text-[15px] font-[600] text-center mt-3 text-gray-600 group-hover:text-primary">
              Fruits & Vegetables
            </h4>
            </Link>
          </SwiperSlide>
            <SwiperSlide>
            <Link href={"/"}>
            
            
            
            <div className="bg-white p-3 w-full rounded-md shadow-md flex items-center justify-center">
              <img src="/img1.png" alt="category" />
            </div>
            <h4 className="text-[15px] font-[600] text-center mt-3 text-gray-600">
              Fruits & Vegetables
            </h4>
            </Link>
          </SwiperSlide>
            <SwiperSlide>
            <Link href={"/"}>
            
            
            
            <div className="bg-white p-3 w-full rounded-md shadow-md flex items-center justify-center">
              <img src="/img1.png" alt="category" />
            </div>
            <h4 className="text-[15px] font-[600] text-center mt-3 text-gray-600">
              Fruits & Vegetables
            </h4>
            </Link>
          </SwiperSlide>

            <SwiperSlide>
            <Link href={"/"}>
            
            
            
            <div className="bg-white p-3 w-full rounded-md shadow-md flex items-center justify-center">
              <img src="/img1.png" alt="category" />
            </div>
            <h4 className="text-[15px] font-[600] text-center mt-3 text-gray-600">
              Fruits & Vegetables
            </h4>
            </Link>
          </SwiperSlide>


           <SwiperSlide>
            <Link href={"/"}>
            
            
            
            <div className="bg-white p-3 w-full rounded-md shadow-md flex items-center justify-center">
              <img src="/img1.png" alt="category" />
            </div>
            <h4 className="text-[15px] font-[600] text-center mt-3 text-gray-600">
              Fruits & Vegetables
            </h4>
            </Link>
          </SwiperSlide>
<SwiperSlide>
            <Link href={"/"}>
            
            
            
            <div className="bg-white p-3 w-full rounded-md shadow-md flex items-center justify-center">
              <img src="/img1.png" alt="category" />
            </div>
            <h4 className="text-[15px] font-[600] text-center mt-3 text-gray-600">
              Fruits & Vegetables
            </h4>
            </Link>
          </SwiperSlide>
<SwiperSlide>
            <Link href={"/"}>
            
            
            
            <div className="bg-white p-3 w-full rounded-md shadow-md flex items-center justify-center">
              <img src="/img1.png" alt="category" />
            </div>
            <h4 className="text-[15px] font-[600] text-center mt-3 text-gray-600">
              Fruits & Vegetables
            </h4>
            </Link>
          </SwiperSlide>



          <SwiperSlide>
            <Link href={"/"}>
            
            
            
            <div className="bg-white p-3 w-full rounded-md shadow-md flex items-center justify-center">
              <img src="/img1.png" alt="category" />
            </div>
            <h4 className="text-[15px] font-[600] text-center mt-3 text-gray-600">
              Fruits & Vegetables
            </h4>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link href={"/"}>
            
            
            
            <div className="bg-white p-3 w-full rounded-md shadow-md flex items-center justify-center">
              <img src="/img1.png" alt="category" />
            </div>
            <h4 className="text-[15px] font-[600] text-center mt-3 text-gray-600">
              Fruits & Vegetables
            </h4>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link href={"/"}>
            
            
            
            <div className="bg-white p-3 w-full rounded-md shadow-md flex items-center justify-center">
              <img src="/img1.png" alt="category" />
            </div>
            <h4 className="text-[15px] font-[600] text-center mt-3 text-gray-600">
              Fruits & Vegetables
            </h4>
            </Link>
          </SwiperSlide>


          <SwiperSlide>
            <Link href={"/"}>
            
            
            
            <div className="bg-white p-3 w-full rounded-md shadow-md flex items-center justify-center">
              <img src="/img1.png" alt="category" />
            </div>
            <h4 className="text-[15px] font-[600] text-center mt-3 text-gray-600">
              Fruits & Vegetables
            </h4>
            </Link>
          </SwiperSlide>

         <SwiperSlide>
            <Link href={"/"}>
            
            
            
            <div className="bg-white p-3 w-full rounded-md shadow-md flex items-center justify-center">
              <img src="/img1.png" alt="category" />
            </div>
            <h4 className="text-[15px] font-[600] text-center mt-3 text-gray-600">
              Fruits & Vegetables
            </h4>
            </Link>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
};

export default CatSlider;
