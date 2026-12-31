import bedImg from "./assets/bed1.jpg";
import person1 from "./assets/person1.jpg";
import starIcon from "./assets/Star.svg";

const FeadbackCard = () => {
  return (
    <>
      <div className="bg-[#DDC7BB] rounded-lg w-100 overflow-hidden">
        <div className="">
          <img
            className="w-100 h-60 object-cover object-center  "
            src={bedImg}
            alt=""
          />
        </div>
        <div className="py-5 px-10 space-y-5 ">
          <div className="flex space-x-5">
            <div className=" rounded-4xl overflow-hidden">
              <img className="size-15 " src={person1} alt="" />
            </div>

            <div>
              <h3 className="text-lg font-bold pb-1 ">Sarah Nguyen</h3>
              <div className="flex gap-x-10  ">
                <p className="font-medium ">San Francisco</p>
                <span className="flex px-2 rounded-md space-x-1  bg-white">
                  <img className="size-5" src={starIcon} alt="" />
                  <p>5.00</p>
                </span>
              </div>
            </div>
          </div>
          <div>
            <p>
              Dwello truly cares about their clients. They listened to my needs
              and preferences and helped me find the perfect home in the Bay
              Area. Their professionalism and attention to detail are unmatched.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default FeadbackCard;
