import { Link } from "react-router-dom";
import logo from "./assets/logo.svg"
import facebook from "./assets/facebook.svg"
import instagram from "./assets/instagram.svg"
import x from "./assets/x.svg"

const Footer = () => {
  return (
    <>
      <footer className="bg-[#DDC7BB] text-[#2B1B12]">
        <div className="container mx-auto grid lg:grid-cols-5 py-15">
          <div className="space-y-5">
            <img src={logo} alt="" />
            <p>Bringing you closer to your dream home, one click at a time.</p>
          </div>
          <div className="flex flex-col space-y-5">
            <h3 className="text-2xl font-bold">About</h3>
            <Link to=""> Our Story</Link>
            <Link to=""> Careers</Link>
            <Link to=""> Our Team</Link>
            <Link to=""> Resources</Link>
          </div>
          <div className="flex flex-col space-y-5">
            <h3 className="text-2xl font-bold">Support</h3>
            <Link to=""> FAQ</Link>
            <Link to=""> Contact Us</Link>
            <Link to=""> Help Center</Link>
            <Link to=""> Terms of Service</Link>
          </div>
          <div className="flex flex-col space-y-5">
            <h3 className="text-2xl font-bold">Find Us</h3>
            <Link to=""> Events</Link>
            <Link to=""> Locations</Link>
            <Link to=""> Newsletter</Link>
            <Link to=""> Resources</Link>
          </div>
          <div className="flex flex-col space-y-5">
            <h3 className="text-2xl font-bold">Our Social</h3>
            <span className="flex space-x-5">
              <img src={instagram} alt="" />
              <Link to=""> Instagram</Link>
            </span>
            <span className="flex space-x-5">
              <img src={facebook} alt="" />
              <Link to=""> Facebook</Link>
            </span>
            <span className="flex space-x-5">
              <img src={x} alt="" />
              <Link to=""> Twitter (x)</Link>
            </span>
          </div>
          
        </div>
      </footer>
    </>
  );
};

export default Footer;
