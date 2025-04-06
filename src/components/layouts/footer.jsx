import Image from "next/image";
import Link from "next/link";
import { AiOutlineLinkedin } from "react-icons/ai";
import { FaInstagram } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <>
      <footer>
        <div className="container_fluid">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-16 lg:gap-1 lg:mt-16 mb-12">
            <div>
              <img src="/footer-logo.svg" alt="footer-logo" />
            </div>

            <div className="flex gap-4 lg:gap-5 w-full lg:w-[540px] justify-between">
              <div className="space-y-4">
                <h4 className="text-base font-bold leading-[100%] uppercase text-white  tracking-[0]">
                  OUR OFFICES :
                </h4>
                <div className="flex items-center gap-3">
                  <Image src="/flag1.png" alt="Lisbon" width={50} height={44} />
                  <span className="text-base leading-[100%] uppercase text-white tracking-[0]">
                    LISBON
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Image
                    src="/flag2.png"
                    alt="Tallinn"
                    width={50}
                    height={44}
                  />
                  <span className="text-base leading-[100%] uppercase text-white tracking-[0]">
                    TALLINN
                  </span>
                </div>
              </div>

              <div className="w-[196px] lg:w-[261px]">
                <div className="flex justify-between h-12">
                  <div className="flex flex-col justify-between">
                    <p className="text-base leading-[100%] font-semibold text-[#F0F7FE]">
                      LinkedIn
                    </p>
                    <p className="text-base leading-[100%] text-[#F0F7FEB8]">
                      /company.log-u
                    </p>
                  </div>
                  <Link
                    href={"#"}
                    className="w-12 h-12 rounded-lg bg-[#3276DE14] flex items-center justify-center text-[#F0F7FE] hover:text-[#030E21] hover:bg-[#F0F7FE] duration-300"
                  >
                    <AiOutlineLinkedin className="text-2xl" />
                  </Link>
                </div>
                <div className="w-full h-[1px] bg-[#3276DE29] my-4"></div>
                <div className="flex justify-between h-12">
                  <div className="flex flex-col justify-between">
                    <p className="text-base leading-[100%] font-semibold text-[#F0F7FE]">
                      Instagram
                    </p>
                    <p className="text-base leading-[100%] text-[#F0F7FEB8]">
                      /log-u
                    </p>
                  </div>
                  <Link
                    href={"#"}
                    className="w-12 h-12 rounded-lg bg-[#3276DE14] flex items-center justify-center text-[#F0F7FE] hover:text-[#030E21]  hover:bg-[#F0F7FE] duration-300"
                  >
                    <FaInstagram className="text-2xl" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[#3276DE14]">
          <div className="container_fluid">
            <div className="flex flex-col lg:flex-row items-center lg:justify-between  py-4 gap-4 lg:gap-2">
              <p className="text-base font-normal leading-[100%] text-[#F0F7FEB8]">
                © Log-U {currentYear}. All rights reserved.
              </p>
              <Link
                href={"./privacy-policy"}
                className="text-base font-normal leading-[100%] text-[#F0F7FEB8]"
              >
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
