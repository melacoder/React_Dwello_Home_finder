import priceIcon from "./assets/price.svg";
import locationIcon from "./assets/location.svg";
import homeIcon from "./assets/home.svg";
import SignUpButton from "./SignUpButton";

const Search = () => {
  return (
    <>
      <div className="flex  items-center justify-center  ">
        <div className=" flex w-300 items-center  bg-[#DDC7BB] p-15  justify-between rounded-lg relative md:relative lg:absolute     ">
          <div className="flex justify-between bg-white rounded-lg active:outline-3 active:outline-amber-400 gap-x-3">
            <input
              className="p-3  outline-none rounded-lg placeholder:text-[#2B1B12] placeholder:font-semibold"
              type="text"
              placeholder="Location"
            />
            <img className="pr-3" src={locationIcon} alt="" />
          </div>
          <div className="flex justify-between bg-white w-70 p-3 rounded-lg indent-3">
            <select className="font-bold">
              <option  value="Type">Type</option>
            </select>
            <img src={homeIcon} alt="" />
          </div>

          <div className="flex justify-between bg-white w-70 p-3 rounded-lg indent-3">
            <select className="font-bold">
              <option value="Type">Type</option>
            </select>
            <img src={priceIcon} alt="" />
          </div>
          <SignUpButton size="md"/>
        </div>
      </div>
    </>
  );
};

export default Search;
