import CatSlider from "@/components/CatSlider";
import HomeSlider from "@/components/HomeSlider";
import PopularProduct from "@/components/PopularProduct";

export default function Home() {
  return (
    <div className="sliderWrapper bg-[#FAFAFA] py-4">
      <HomeSlider />
      <CatSlider/>
      <PopularProduct/>
    </div>
  );
}