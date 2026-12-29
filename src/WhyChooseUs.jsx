import FeatureCard from "./FeatureCard";
import personIcon from "./assets/person.svg";
import mapIcon from "./assets/map.svg";
import supportIcon from "./assets/support.svg";
import informationIcon from "./assets/information.svg";

const WhyChooseUs = () => {
  let whyChooseUsDatas = [
    {
      Icon: mapIcon,
      head: "Expert Guidance",
      detail:
        "Benefit from our team's seasoned expertise for a smooth buying experience",
    },
    {
      Icon: personIcon,
      head: "Personalized Service",
      detail:
        "Our services adapt to your unique needs, making your journey stress-free",
    },
    {
      Icon: informationIcon,
      head: "Transparent Process",
      detail:
        "Stay informed with our clear and honest approach to buying your home",
    },
    {
      Icon: supportIcon,
      head: "Exceptional Support",
      detail:
        "Providing peace of mind with our responsive and attentive customer service",
    },
  ];

  return (
    <>
      <div className="my-30">
        <div className="flex justify-center items-center flex-col space-y-10 mb-20">
          <h1 className="text-5xl font-bold">Why Choose Us</h1>
          <p className="max-w-2xl text-center text-lg font-bold ">
            Elevating Your Home Buying Experience with Expertise, Integrity, and
            Unmatched Personalized Service
          </p>
        </div>
        <div className="container mx-auto grid lg:grid-cols-4 ">
          {whyChooseUsDatas.map((data, index) => {
            return (
              <FeatureCard key = {index}
                img={data.Icon}
                head={data.head}
                detail={data.detail}
              />
            );
          })}
        </div>
      </div>
    </>
  );
};

export default WhyChooseUs;
