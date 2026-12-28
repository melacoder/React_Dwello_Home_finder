import heroImage from "./assets/hero image 1.svg";
import SignUpButton from "./SignUpButton";
const Hero = () => {
  return (
    <>
      <div className="grid grid-cols-2 bg-[#FEF7F2] ">
        <div className="flex flex-col items-center py-50">
          <h1 className="text-6xl font-extrabold ">Find Your <br /> Dream Home</h1>
          <p className="text-xl font-medium text-[#2B1B12] max-w-sm line-clamp-4">
            Explore our curated selection of exquisite properties meticulously
            tailored to your unique dream home vision
          </p>
          <div>
            <SignUpButton />
          </div>
        </div>
        <div>
          <img src={heroImage} alt="" />
        </div>
      </div>
    </>
  );
};

export default Hero;
