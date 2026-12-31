// import home1 from "./assets/home1.png"
// import home2 from "./assets/home2.png"
// import home3 from "./assets/home3.png"
// import location from "./assets/location.png"
// import rooms from "./assets/rooms.png"
// import size from "./assets/size.png"

import ResidenceCard from "./ResidenceCard";

const PopularResidences = () => {
  return (
    <>
      <div className="flex items-center justify-center  pb-10">
        <h1 className="text-5xl font-extrabold">Our Popular Residences</h1>
      </div>
      <div className=" container mx-auto grid lg:grid-cols-3 justify-items-center ">
        <ResidenceCard />
        <ResidenceCard />
        <ResidenceCard />
      </div>
    </>
  );
};

export default PopularResidences;
