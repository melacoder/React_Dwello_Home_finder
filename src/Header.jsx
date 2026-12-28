import dwelloLogo from "./assets/logo.svg";
import searchIcon from "./assets/search.svg";
import userIcon from "./assets/user.svg";
import SignUpButton from "./SignUpButton";

const Header = () => {
  return (
    <>
      <header className="flex justify-between items-center  px-30 py-8 bg-[#FEF7F2]">
        <div className="">
          <img src={dwelloLogo} alt="" />
        </div>
        <nav className="ml-40">
          <ul className="flex gap-20 text-xl font-bold ">
            <li>
              <link to="/" />
              Home
            </li>
            <li>
              <link to="Service" />
              Service
            </li>
            <li>
              <link to="Agents" />
              Agents
            </li>
            <li>
              <link to="Contact" />
              Contact
            </li>
          </ul>
        </nav>
        <div className="flex gap-15 ml-10">
          <img src={searchIcon} alt="" />
          <img src={userIcon} alt="" />
        </div>
        <div className="" >
          <SignUpButton/> 
        </div>
      </header>
    </>
  );
};

export default Header;
