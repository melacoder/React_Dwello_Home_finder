import FeadbackCard from "./FeadbackCard";
import bed1 from "./assets/bed1.jpg";
import bed2 from "./assets/bed2.jpg";
import bed3 from "./assets/bed3.jpg";
import person1 from "./assets/person1.jpg";
import person2 from "./assets/person2.jpg";
import person3 from "./assets/person3.jpg";
import starIcon from "./assets/Star.svg";

const Feadback = () => {
  const feadbackCardData = [
    {
      bed: bed1,
      person: person1,
      star: starIcon,
      name: "Sarah Bguyen",
      city: "San Franscisco",
      rating: 5.0,
      detail:
        "Dwello truly cares about their clients. They listened to my needs and preferences and helped me find the perfect home in the Bay Area. Their professionalism and attention to detail are unmatched.",
    },
    {
      bed: bed2,
      person: person2,
      star: starIcon,
      name: "Michael Rodriguez",
      city: "San Diego",
      rating: 3.0,
      detail:
        "I had a fantastic experience working with Dwello. Their expertise and personalized service exceeded my expectations. I found my dream home quickly and smoothly. Highly recommended!",
    },
    {
      bed: bed3,
      person: person3,
      star: starIcon,
      name: "Emily Johson",
      city: "Los Angless",
      rating: 4.0,
      detail:
        "Dwello made my dream of owning a home a reality! Their team provided exceptional support and guided me through every step of the process. I couldn't be happier with my new home!",
    },
  ];

  return (
    <>
      <div className="bg-[#FEF7F2] py-2 mt-20 pb-20">
        <div className="flex justify-center my-20 text-5xl font-extrabold text-center text-[#2B1B12]">
          <h1>
            What People Say <br /> About Dwello
          </h1>
        </div>
        <div className=" container mx-auto grid lg:grid-cols-3  justify-items-center">
          {feadbackCardData.map((data) => {
            return (
              <FeadbackCard
                bed={data.bed}
                person={data.person}
                star={data.star}
                name={data.name}
                city={data.city}
                rating={data.rating}
                detail={data.detail}
              />
            );
          })}
        </div>
        <div className="flex justify-center  my-20 space-x-10 ">
          <div className="bg-black  text-white font-bold rounded-3xl w-15 h-15 p-5">/\</div>
          <div className="bg-black  rounded-3xl w-15 h-15 p-5">/\</div>
        </div>
      </div>
    </>
  );
};

export default Feadback;
