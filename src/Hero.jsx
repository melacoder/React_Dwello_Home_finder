import heroImage from "./assets/hero image 1.svg";
import SignUpButton from "./SignUpButton";
const Hero = () => {
  return (
    <>
      <div className="grid grid:cols-1 lg:grid-cols-2 bg-[#FEF7F2]   ">
        <div className=" container mx-auto max-w-xl flex flex-col  py-50 gap-5">
          <h1 className="text-7xl font-extrabold ">
            Find Your <br /> Dream Home
          </h1>
          <p className="text-lg font-bold text-[#2B1B12] max-w-sm">
            Explore our curated selection of exquisite properties meticulously
            tailored to your unique dream home vision
          </p>
          <div className=" py-10">
            <SignUpButton size="lg"  style="forHero"/>
          </div>
        </div>
        <div className="">
          <img className="size-210" src={heroImage} alt="" />
        </div>
      </div>
    </>
  );
};

export default Hero;
