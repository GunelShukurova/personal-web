import { BsArrowUpRightCircleFill } from "react-icons/bs";
import { FaPhoneAlt } from "react-icons/fa";
import { IoMailOutline } from "react-icons/io5";
import { IoLocationOutline } from "react-icons/io5";
import { FaInstagram } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { RiTwitterXLine } from "react-icons/ri";

const Footer = () => {
  return (
    <div>
      <footer className="bg-[#0F2462] px-4 sm:px-10 lg:px-16 py-10 w-full pt-16 md:pt-20 mt-20 md:mt-40">
        
      <div className="flex flex-col md:flex-row justify-between items-start flex-wrap gap-10 border-b border-dashed pb-10 md:pb-20 border-white">

          <div className="flex flex-col gap-7 items-center md:items-start text-center md:text-left">
<div className="mb-10 md:mb-0 max-w-full md:max-w-xs text-left flex flex-col items-start">
              <span className="text-white font-normal text-2xl sm:text-3xl md:text-[32px]">
                Let’s build something remarkable together.
              </span>
            </div>

        <div className="flex flex-wrap items-center gap-3 justify-start">
  <button className="rounded-[190px] border text-white border-white px-[20px] py-[12px] md:px-[32px] md:py-[16px]">
    Discuss the project
  </button>

  <span className="text-3xl md:text-5xl text-white flex items-center">
    <BsArrowUpRightCircleFill />
  </span>
</div>
          </div>

     <div className="flex flex-col gap-5 min-w-[120px] items-start text-left">
            <span className="font-normal text-lg tracking-wider text-white">
              Contact
            </span>

            <ul className="text-sm sm:text-base space-y-1 text-white flex flex-col gap-3 font-light">

              <div className="flex gap-5 items-start">
                <span>
                  <FaPhoneAlt />
                </span>
                <div>
                  <li>(+994)50 777 55 66</li>
                  <li>(+994)50 777 55 66</li>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <span>
                  <IoMailOutline />
                </span>
                <li>globalcs@gmail.com</li>
              </div>

              <div className="flex gap-4 items-center">
                <span>
                  <IoLocationOutline />
                </span>
                <li>Qafqaz Baku City Hotel & Residences</li>
              </div>

              <div className="flex gap-4 mt-6 text-lg">
                <li><FaInstagram /></li>
                <li><FaFacebookF /></li>
                <li><RiTwitterXLine /></li>
              </div>

            </ul>
          </div>

          <div className="flex flex-col gap-5 min-w-[120px] items-start text-left">
            <span className="font-normal text-lg tracking-wider text-white">
              Links
            </span>

            <ul className="text-sm sm:text-base text-white flex flex-col gap-3 font-light">
              <li>Project</li>
              <li>Services</li>
              <li>About</li>
              <li>Blog</li>
              <li>Contact</li>
            </ul>
          </div>

        </div>

        <div className="mt-6 md:mt-10 text-center md:text-left">
          <span className="text-white text-sm sm:text-base">
            &copy; Global Construction Services - 2025
          </span>
        </div>

      </footer>
    </div>
  );
};

export default Footer;