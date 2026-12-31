import home1 from "./assets/home1.png";
import location from "./assets/location.svg";
import rooms from "./assets/rooms.svg";
import SignUpButton from "./SignUpButton";
import size from "./assets/size.svg";
const ResidenceCard = () => {
  return (
    <>
      <div className=" bg-[#DDC7BB] w-100 space-y-5  pb-5 flex flex-col   rounded-lg overflow-hidden">
        <div>
          <img src={home1} alt="" />
        </div>
        <div className=" px-5 space-y-5 text-[#2B1B12]">
          <div className="flex space-x-3 ">
            <img src={location} alt="" />
            <h3 className="text-lg font-bold">San Francisco, California</h3>
          </div>

          <div className="flex space-x-3">
            <img className="bg-white rounded-sm" src={rooms} alt="" />
            <p className="pr-10">4 Rooms</p>

            <img className="bg-white rounded-sm" src={size} alt="" />
            <p>3,500 sq ft</p>
          </div>
          <div className="flex  items-center justify-between">
            <SignUpButton size="sm" style="forResidence" />
            <p className="font-bold text-xl pr-10">$2,500,000</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default ResidenceCard;
