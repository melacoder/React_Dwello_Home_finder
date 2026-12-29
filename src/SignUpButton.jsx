import { Link } from "react-router-dom";

const SignUpButton = ({ size = "md", style = "forHead", color="forHead" }) => {
  const sizes = {
    md: "px-7 py-2  ",
    lg: "px-15 py-5",
  };
  const styles = {
    forHead: "bg-[#2B1B12] font-bold",
    forHero: "bg-[#2B1B12] font-bold text-xl"


  };
  const colors ={
    forHead: "text-white"
  }
  return (
    <>
      <Link
        to="/signup"
        className={`rounded-lg ${sizes[size]} ${styles[style]} ${colors[color]}`}
      >
        signup
      </Link>
    </>
  );
};

export default SignUpButton;
