import { Link } from "react-router-dom";

const SignUpButton = ({ size = "md", header = "forHead", color="forHead" }) => {
  const sizes = {
    md: "px-7 py-2  ",
    lg: "px-8 py-3",
  };
  const style = {
    forHead: "bg-[#2B1B12] font-bold"

  };
  const colors ={
    forHead: "text-white"
  }
  return (
    <>
      <Link
        to="/signup"
        className={`rounded-lg ${sizes[size]} ${style[header]} ${colors[color]}`}
      >
        signup
      </Link>
    </>
  );
};

export default SignUpButton;
