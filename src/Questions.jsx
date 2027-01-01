import SignUpButton from "./SignUpButton.jsx";
import badgeIcon from "./assets/badge.svg"
import emailIcon from "./assets/email.svg"
const Questions = () => {
  return (
    <>
      <div className="flex  flex-col items-center space-y-15 my-20  text-[#2B1B12]">
        <div className="text-5xl font-bold text-center space-y-5">
          <h1>Do You Have Any Questions? </h1>
          <p>Get Help From Us</p>
        </div>
        <div className="flex text-lg space-x-20">
          <div className="flex space-x-5">
            <img src={badgeIcon} alt="" />
            <p>Chat live with our support team</p>
          </div>
          <div className="flex space-x-5">
            <img src={badgeIcon} alt="" />
            <p>Browse our FAQ</p>
          </div>
        </div>
        <div className="flex space-x-20 ">
          <div className="flex bg-[#DDC7BB] pr-10 px-5 rounded-lg items-center">
            <img className="size-8" src={emailIcon} alt="" />
            <input className="px-15 py-4 outline-none " type="text" placeholder="Enter Your email address.." />
          </div>
          
          <SignUpButton  name="Submit"  size="lg" />
        </div>
      </div>
    </>
  );
};

export default Questions;
