
import SignUpButton from "./SignUpButton";

const ResidenceCard = ({img, location, head, rooms,roomsDetail, price, size, sizeIcon}) => {
  return (
    <>
      <div className=" bg-[#DDC7BB] w-100 space-y-5  pb-5 flex flex-col   rounded-lg overflow-hidden">
        <div>
          <img src={img} alt="" />
        </div>
        <div className=" px-5 space-y-5 text-[#2B1B12]">
          <div className="flex space-x-3 ">
            <img src={location} alt="" />
            <h3 className="text-lg font-bold">{head}</h3>
          </div>

          <div className="flex space-x-3">
            <img className="bg-white rounded-sm" src={rooms} alt="" />
            <p className="pr-10"> {roomsDetail} </p>

            <img className="bg-white rounded-sm" src={sizeIcon} alt="" />
            <p>{size}</p>
          </div>
          <div className="flex  items-center justify-between">
            <SignUpButton size="sm" style="forResidence" />
            <p className="font-bold text-xl pr-10">{price}</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default ResidenceCard;
