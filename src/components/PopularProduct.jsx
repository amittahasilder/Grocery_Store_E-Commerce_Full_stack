"use client";

import React from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";

const PopularProducts = () => {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <section className="bg-white py-5">
      <div className="container">
        <div className="flex items-center justify-between">
          <div className="col w-[30%]">
            <h2 className="text-[20px] text-gray-800 font-[600]">
              Popular Products
            </h2>
            <p className="text-[16px] text-gray-800">
              Do not miss the current offers
            </p>
          </div>

          <div className="col2 w-[70%]">

  <Tabs
  value={value}
  onChange={handleChange}
  variant="scrollable"
  scrollButtons
  allowScrollButtonsMobile
  aria-label="scrollable force tabs example"
>
  <Tab label="Breads & Bakery" />
  <Tab label="Breads & Bakery" />
  <Tab label="Breaksfast & Dairy" />
  <Tab label="Meats & Seafood" />
  <Tab label="Fruits & Vegetables" />
  <Tab label="Frozen 
Foods" />
  <Tab label="Grocery & 
Staples" />
    <Tab label="Item Seven" />

  <Tab label="Baby & " />

  <Tab label="Fruits & Vegetables" />

  <Tab label="Beverages" />

</Tabs>

          </div>
        </div>
      </div>
    </section>
  );
};

export default PopularProducts;