const FeatureCard = ({ img, head, detail }) => {
  return (
    <>
      <div className=" bg-[#DDC7BB] p-8 rounded-lg w-70 space-y-3">
        <div className="bg-white w-20 p-3 rounded-lg ">
          <img src={img} alt="" />
        </div>
        <h3 className="text-lg font-bold">{head}</h3>
        <p className="text-[#2B1B12]">{detail}</p>
      </div>
    </>
  );
};

export default FeatureCard;
