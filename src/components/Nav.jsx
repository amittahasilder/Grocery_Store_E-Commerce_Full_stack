import Link from "next/link";
import React from "react";
import { FaAngleDown } from "react-icons/fa6";

const Nav = () => {
  return (
    <nav className="py-3">
      <div className="container flex items-center justify-between gap-5">
        <Link
          href="/"
          className="text-[15px]  text-gray-800  font-[600] hover:text-primary "
        >
          Home
        </Link>
        <Link
          href="/"
          className=" text-[15px]  text-gray-800 font-[600] hover:text-primary  "
        >
          Fruits & Vegetables
        </Link>
        <Link
          href="/"
          className=" text-[15px] text-gray-800 font-[600]  hover:text-primary "
        >
          Meats & Seafood
        </Link>
        <Link
          href="/"
          className=" text-[15px] text-gray-800 font-[600] hover:text-primary "
        >
          Breaksfast & Dairy
        </Link>
        <Link
          href="/"
          className=" text-[15px] text-gray-800 font-[600]  hover:text-primary "
        >
          Breads & Bakery
        </Link>
        <Link
          href="/"
          className=" text-[15px] text-gray-800 font-[600]  hover:text-primary "
        >
          Beverages
        </Link>
        <Link
          href="/"
          className=" text-[15px] text-gray-800 font-[600]  hover:text-primary "
        >
          Frozen Foods
        </Link>
        <Link
          href="/"
          className=" text-[15px] text-gray-800 font-[600]  hover:text-primary "
        >
          Biscuits & Snacks
        </Link>
        <Link
          href="/"
          className=" text-[15px] text-gray-800 font-[600]  hover:text-primary "
        >
          Grocery & Staples
        </Link>

        <div className="relative">
          <span className="text-[15px] text-gray-800 font-[600] hover:text-primary flex items-center">
            More <FaAngleDown className="size={18}" />
          </span>

        <div className="dropdown-menu flex flex-col absolute top-[0%] right-0 bg-white shadow-md rounded-md overflow-hidden w-[200px] invisible opacity-0 transition group-hover:visible group-hover:opacity-100">

            <Link
              href="/"
              className=" text-[15px] text-gray-800 font-[600]  hover:text-primary py-2 px-2 "
            >
              Beverages
            </Link>
            <Link
              href="/"
              className=" text-[15px] text-gray-800 font-[600]  hover:text-primary py-2 px-2 "
            >
              Frozen Foods
            </Link>

             <Link
              href="/"
              className=" text-[15px] text-gray-800 font-[600]  hover:text-primary py-2 px-2 "
            >
              Beverages
            </Link>
            <Link
              href="/"
              className=" text-[15px] text-gray-800 font-[600]  hover:text-primary py-2 px-2 "
            >
              Frozen Foods
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
