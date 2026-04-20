import { Link } from "react-router-dom";
import { IoIosArrowDown } from "react-icons/io";
import { FaBars } from "react-icons/fa6";

const Header = () => {
  return (
    <div className="px-4 md:px-8 w-full">
      <div className="flex border-b-2 border-[#00175B] border-dashed justify-between items-center w-full max-w-[1376px] h-[92px] mx-auto mt-[14px]">

        {/* LOGO */}
        <div>
          <img
            className="w-[90px] md:w-[111px] h-[50px] md:h-[64px]"
            src="https://t4.ftcdn.net/jpg/01/01/45/57/360_F_101455710_jgzphXD6NGnPEUgH292nHplmgbmnPUiy.jpg"
            alt=""
          />
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-11 items-center">
          <Link to="/" className="text-[#00175B] text-[20px]">Project</Link>
          <Link to="/" className="text-[#00175B] text-[20px]">Services</Link>
          <Link to="/" className="text-[#00175B] text-[20px]">About</Link>
          <Link to="/" className="text-[#00175B] text-[20px]">Contact</Link>

          <div className="flex items-center">
            <span className="border border-[#00175B] px-[24px] py-[12px] text-[20px] text-[#00175B] rounded-full flex items-center gap-[6px] justify-center">
              Eng
              <IoIosArrowDown />
            </span>
          </div>
        </div>

        {/* MOBILE MENU ICON */}
        <div className="md:hidden text-[#00175B] text-2xl">
          <FaBars />
        </div>

      </div>
    </div>
  );
};

export default Header;
