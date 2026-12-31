import bedImg from "./assets/bed1.jpg";
import person1 from "./assets/person1.jpg";
import starIcon from "./assets/Star.svg";

const FeadbackCard = ({ bed, person, star, name, city, rating, detail }) => {
  return (
    <>
      <div className="bg-[#DDC7BB] text-[#2B1B12] rounded-lg w-100 overflow-hidden">
        <div className="">
          <img
            className="w-100 h-60 object-cover object-center  "
            src={bed}
            alt=""
          />
        </div>
        <div className="py-5 px-10 space-y-5 ">
          <div className="flex space-x-5">
            <div className=" rounded-4xl overflow-hidden">
              <img className="size-15 " src={person} alt="" />
            </div>

            <div>
              <h3 className="text-lg font-bold pb-1 ">{name}</h3>
              <div className="flex gap-x-10  ">
                <p className="font-medium ">{city}</p>
                <span className="flex px-2 rounded-md space-x-1  bg-white">
                  <img className="size-5" src={star} alt="" />
                  <p>{rating}</p>
                </span>
              </div>
            </div>
          </div>
          <div>
            <p>{detail}</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default FeadbackCard;
