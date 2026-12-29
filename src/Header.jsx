import dwelloLogo from "./assets/logo.svg";
import searchIcon from "./assets/search.svg";
import userIcon from "./assets/user.svg";
import SignUpButton from "./SignUpButton";

const Header = () => {
  return (
    <>
      <header className="   pt-8 bg-[#FEF7F2]">
        <div className="flex justify-between container mx-auto px-6 ">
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
            <img className="h-6 w-auto" src={searchIcon} alt="" />
            <img className="h-6 w-auto" src={userIcon} alt="" />
          </div>
          <div className="">
            <SignUpButton />
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
