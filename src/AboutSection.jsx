import luxuryHome from "./assets/luxury.svg";
const AboutSection = () => {
  return (
    <>
      <div className="grid  grid-cols-1 lg:grid-cols-2 mt-60 container  mx-auto ">
        <div>
          <img className="rounded-lg" src={luxuryHome} alt="" />
        </div>
        <div className="space-y-10 py-10 text-[#2B1B12]">
          <h1 className="text-5xl  font-extrabold ">
            We Help You To Find <br /> Your Dream Home
          </h1>

          <p className="text-lg max-w-lg font-extrabold text-gray-600">
            From cozy cottages to luxurious estates, our dedicated team guides
            you through every step of the journey, ensuring your dream home
            becomes a reality
          </p>

          <div className="flex space-x-20 ">
            <span className="space-y-1">
              <p className="text-5xl font-bold">8K+</p>
              <p className="font-medium">Houses Available</p>
            </span>
            <span className="space-y-1">
              <p className="text-5xl font-bold">6K+</p>
              <p className="font-medium">Houses Sold</p>
            </span>
            <span className="space-y-1">
              <p className="text-5xl font-bold">2K+</p>
              <p className="font-medium">Trusted Agents</p>
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutSection;
