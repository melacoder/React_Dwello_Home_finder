import FeadbackCard from "./FeadbackCard";

const Feadback = () => {
  return (
    <>
      <div>
        <div className="flex justify-center my-20 text-5xl font-extrabold text-center text-[#2B1B12]">
          <h1>
            What People Say <br /> About Dwello
          </h1>
        </div>
        <div className=" container mx-auto grid lg:grid-cols-3  justify-items-center">
          <FeadbackCard />
          <FeadbackCard />
          <FeadbackCard />
        </div>
      </div>
    </>
  );
};

export default Feadback;
