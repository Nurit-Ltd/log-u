import Image from "next/image";
import { AiOutlineLinkedin } from "react-icons/ai";
import { FaInstagram } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <>
      <footer className="bg-[#0B1120] text-white py-6 px-4 md:px-12 lg:px-24">
        <div className="container_fluid flex flex-col lg:flex-row justify-between">
          <div className="w-[119px]">
            <Image src="/logo.svg" alt="Log" width={50} height={30} />
          </div>

          <div className="flex flex-row  lg:items-end lg:gap-x-44 justify-between  mt-6 lg:mt-0">
            <div>
              <h4 className="text-gray-300 font-semibold text-sm text-nowrap">
                OUR OFFICES:
              </h4>
              <div className="flex  gap-2 mt-2">
                <Image src="/flag1.png" alt="Lisbon" width={50} height={44} />
                <span className="text-gray-400 text-sm">LISBON</span>
              </div>
              <div className="flex  gap-2 mt-1">
                <Image src="/flag2.png" alt="Tallinn" width={50} height={44} />
                <span className="text-gray-400 text-sm">TALLINN</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <a
                href="https://linkedin.com/company/log-u"
                className="items-center justify-between text-white text-base gap-24 max-lg:gap-4 flex"
              >
                <span>
                  <span>LinkedIn</span>
                  <p className="text-sm text-[#F0F7FE]">/company.log-u</p>
                </span>
                <span className="w-[48px] h-[48px] text-gray-400 bg-[rgba(50,119,222,0.08)] hover:bg-[#F0F7FE] hover:text-gray-500 flex justify-center items-center">
                  <AiOutlineLinkedin className="text-xl" />
                </span>
              </a>

              <a
                href="https://instagram.com/log-u"
                className="items-center justify-between text-white text-base gap-24 max-lg:gap-4 flex"
              >
                <span>
                  <span className="text-sm">Instagram</span>
                  <p>/log-u</p>
                </span>
                <span className="w-[48px] h-[48px] text-gray-400 bg-[rgba(50,119,222,0.08)] hover:bg-[#F0F7FE] hover:text-gray-500 flex justify-center items-center">
                  <FaInstagram className="text-xl" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </footer>

      <div className="container_fluid flex flex-col lg:flex-row items-center lg:justify-between bg-[#0B1120] text-white py-6 px-4 md:px-12 lg:px-24">
        <p className="text-gray-400 text-sm my-3">
          © Log-U {currentYear}. All rights reserved.
        </p>
        <p className="text-gray-400 text-sm my-3">privacy policy</p>
      </div>
    </>
  );
}
