import home1 from "./assets/home1.png";
import home2 from "./assets/home2.png";
import home3 from "./assets/home3.png";
import locationIcon from "./assets/location.svg";
import roomIcon from "./assets/rooms.svg";
import sizeIcon from "./assets/size.svg";

import ResidenceCard from "./ResidenceCard";

const PopularResidences = () => {
  const residenceData = [
    {
      image: home1,
      location: locationIcon,
      head: "San Francisco, California",
      roomIcon: roomIcon,
      roomsDetail: "4 Rooms",
      sizeIcon: sizeIcon,
      sizeDetail: "3,500 sq ft",
      price: "$2,500,000",
    },
    {
      image: home2,
      location: locationIcon,
      head: "Beverly Hills, California",
      roomIcon: roomIcon,
      roomsDetail: "3 Rooms",

      sizeIcon: sizeIcon,
      sizeDetail: "1,500 sq ft",
      price: "$850,000",
    },
    {
      image: home3,
      location: locationIcon,
      head: "Palo Alto, California",
      roomIcon: roomIcon,
      roomsDetail: "6 Rooms",
      sizeIcon: sizeIcon,
      sizeDetail: "4,000 sq ft",
      price: "$3,700,000",
    },
  ];

  return (
    <>
      <div className="flex items-center justify-center  pb-10">
        <h1 className="text-5xl font-extrabold">Our Popular Residences</h1>
      </div>
      <div className=" container mx-auto grid lg:grid-cols-3 justify-items-center ">
        {residenceData.map((data, index) => {
          return (
            <ResidenceCard
              key={index}
              img={data.image}
              location={data.location}
              head={data.head}
              rooms={data.roomIcon}
              roomsDetail={data.roomsDetail}
              size={data.sizeDetail}
              sizeIcon={data.sizeIcon}
              price={data.price}
            />
          );
        })}
      </div>
    </>
  );
};

export default PopularResidences;
