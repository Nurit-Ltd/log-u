import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <>
      <footer>
        <div className="container_fluid">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-16 lg:gap-1 lg:mt-16 mb-12">
            <Link
              href="/"
              className="block"
            >
              <img
                src="/footer-logo.svg"
                alt="footer-logo"
              />
            </Link>

            <div className="flex gap-4 lg:gap-5 w-full lg:w-[540px] justify-between">
              <div className="space-y-4">
                <h4 className="text-base font-bold leading-[100%] uppercase text-white  tracking-[0]">
                  OUR OFFICES :
                </h4>
                <div className="flex items-center gap-3">
                  <Image
                    src="/flag1.png"
                    alt="Lisbon"
                    width={50}
                    height={44}
                  />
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
                    <p className="text-base leading-[100%] text-[rgba(240,247,254,0.64)]">
                      /log-u-software
                    </p>
                  </div>
                  <Link
                    href={"https://pt.linkedin.com/company/log-u-software"}
                    target="_blank"
                    className="w-12 h-12 group rounded-lg bg-[rgba(50,119,222,0.08)] flex items-center justify-center text-[#F0F7FE] hover:text-[#030E21] hover:bg-[#F0F7FE] duration-300"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                    >
                      <path
                        d="M18.25 0.25H1.75C1.35218 0.25 0.970644 0.408035 0.68934 0.68934C0.408035 0.970644 0.25 1.35218 0.25 1.75V18.25C0.25 18.6478 0.408035 19.0294 0.68934 19.3107C0.970644 19.592 1.35218 19.75 1.75 19.75H18.25C18.6478 19.75 19.0294 19.592 19.3107 19.3107C19.592 19.0294 19.75 18.6478 19.75 18.25V1.75C19.75 1.35218 19.592 0.970644 19.3107 0.68934C19.0294 0.408035 18.6478 0.25 18.25 0.25ZM18.25 18.25H1.75V1.75H18.25V18.25ZM7 8.5V14.5C7 14.6989 6.92098 14.8897 6.78033 15.0303C6.63968 15.171 6.44891 15.25 6.25 15.25C6.05109 15.25 5.86032 15.171 5.71967 15.0303C5.57902 14.8897 5.5 14.6989 5.5 14.5V8.5C5.5 8.30109 5.57902 8.11032 5.71967 7.96967C5.86032 7.82902 6.05109 7.75 6.25 7.75C6.44891 7.75 6.63968 7.82902 6.78033 7.96967C6.92098 8.11032 7 8.30109 7 8.5ZM15.25 11.125V14.5C15.25 14.6989 15.171 14.8897 15.0303 15.0303C14.8897 15.171 14.6989 15.25 14.5 15.25C14.3011 15.25 14.1103 15.171 13.9697 15.0303C13.829 14.8897 13.75 14.6989 13.75 14.5V11.125C13.75 10.6277 13.5525 10.1508 13.2008 9.79917C12.8492 9.44754 12.3723 9.25 11.875 9.25C11.3777 9.25 10.9008 9.44754 10.5492 9.79917C10.1975 10.1508 10 10.6277 10 11.125V14.5C10 14.6989 9.92098 14.8897 9.78033 15.0303C9.63968 15.171 9.44891 15.25 9.25 15.25C9.05109 15.25 8.86032 15.171 8.71967 15.0303C8.57902 14.8897 8.5 14.6989 8.5 14.5V8.5C8.50093 8.31629 8.56926 8.13931 8.69201 8.00264C8.81477 7.86596 8.98342 7.7791 9.16598 7.75852C9.34853 7.73794 9.53229 7.78508 9.68239 7.89099C9.8325 7.99691 9.93851 8.15423 9.98031 8.33313C10.4877 7.98894 11.0792 7.78947 11.6914 7.75611C12.3036 7.72276 12.9133 7.85679 13.455 8.14381C13.9968 8.43083 14.4501 8.86 14.7664 9.38523C15.0826 9.91046 15.2498 10.5119 15.25 11.125ZM7.375 5.875C7.375 6.0975 7.30902 6.31501 7.1854 6.50002C7.06179 6.68502 6.88609 6.82922 6.68052 6.91436C6.47495 6.99951 6.24875 7.02179 6.03052 6.97838C5.81229 6.93498 5.61184 6.82783 5.4545 6.6705C5.29717 6.51316 5.19002 6.31271 5.14662 6.09448C5.10321 5.87625 5.12549 5.65005 5.21064 5.44448C5.29578 5.23891 5.43998 5.06321 5.62498 4.9396C5.80999 4.81598 6.0275 4.75 6.25 4.75C6.54837 4.75 6.83452 4.86853 7.0455 5.0795C7.25647 5.29048 7.375 5.57663 7.375 5.875Z"
                        fill="currentColor"
                        className="group-hover:fill-[rgba(4,26,48,0.64)] transition-all duration-300"
                      />
                    </svg>
                  </Link>
                </div>
                <div className="w-full h-[1px] bg-[rgba(50,119,222,0.08)] my-4"></div>
                <div className="flex justify-between h-12">
                  <div className="flex flex-col justify-between">
                    <p className="text-base leading-[100%] font-semibold text-[#F0F7FE]">
                      Instagram
                    </p>
                    <p className="text-base leading-[100%] text-[rgba(240,247,254,0.64)]">
                      /loguconsulting
                    </p>
                  </div>
                  <Link
                    href={"https://www.instagram.com/loguconsulting/"}
                    target="_blank"
                    className="w-12 h-12 group rounded-lg bg-[#3276DE14] flex items-center justify-center text-[#F0F7FE] hover:text-[#030E21] hover:bg-[#F0F7FE] duration-300"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                    >
                      <path
                        d="M10 5.5C9.10998 5.5 8.23995 5.76392 7.49993 6.25839C6.75991 6.75285 6.18314 7.45566 5.84254 8.27792C5.50195 9.10019 5.41283 10.005 5.58647 10.8779C5.7601 11.7508 6.18868 12.5526 6.81802 13.182C7.44736 13.8113 8.24918 14.2399 9.12209 14.4135C9.99501 14.5872 10.8998 14.4981 11.7221 14.1575C12.5443 13.8169 13.2471 13.2401 13.7416 12.5001C14.2361 11.76 14.5 10.89 14.5 10C14.4988 8.80691 14.0243 7.66303 13.1806 6.81939C12.337 5.97575 11.1931 5.50124 10 5.5ZM10 13C9.40666 13 8.82664 12.8241 8.33329 12.4944C7.83994 12.1648 7.45542 11.6962 7.22836 11.148C7.0013 10.5999 6.94189 9.99667 7.05764 9.41473C7.1734 8.83279 7.45912 8.29824 7.87868 7.87868C8.29824 7.45912 8.83279 7.1734 9.41473 7.05764C9.99667 6.94189 10.5999 7.0013 11.148 7.22836C11.6962 7.45542 12.1648 7.83994 12.4944 8.33329C12.8241 8.82664 13 9.40666 13 10C13 10.7956 12.6839 11.5587 12.1213 12.1213C11.5587 12.6839 10.7956 13 10 13ZM14.5 0.25H5.5C4.10807 0.251489 2.77358 0.805091 1.78933 1.78933C0.805091 2.77358 0.251489 4.10807 0.25 5.5V14.5C0.251489 15.8919 0.805091 17.2264 1.78933 18.2107C2.77358 19.1949 4.10807 19.7485 5.5 19.75H14.5C15.8919 19.7485 17.2264 19.1949 18.2107 18.2107C19.1949 17.2264 19.7485 15.8919 19.75 14.5V5.5C19.7485 4.10807 19.1949 2.77358 18.2107 1.78933C17.2264 0.805091 15.8919 0.251489 14.5 0.25ZM18.25 14.5C18.25 15.4946 17.8549 16.4484 17.1517 17.1517C16.4484 17.8549 15.4946 18.25 14.5 18.25H5.5C4.50544 18.25 3.55161 17.8549 2.84835 17.1517C2.14509 16.4484 1.75 15.4946 1.75 14.5V5.5C1.75 4.50544 2.14509 3.55161 2.84835 2.84835C3.55161 2.14509 4.50544 1.75 5.5 1.75H14.5C15.4946 1.75 16.4484 2.14509 17.1517 2.84835C17.8549 3.55161 18.25 4.50544 18.25 5.5V14.5ZM16 5.125C16 5.3475 15.934 5.56501 15.8104 5.75002C15.6868 5.93502 15.5111 6.07922 15.3055 6.16436C15.1 6.24951 14.8738 6.27179 14.6555 6.22838C14.4373 6.18498 14.2368 6.07783 14.0795 5.9205C13.9222 5.76316 13.815 5.56271 13.7716 5.34448C13.7282 5.12625 13.7505 4.90005 13.8356 4.69448C13.9208 4.48891 14.065 4.31321 14.25 4.1896C14.435 4.06598 14.6525 4 14.875 4C15.1734 4 15.4595 4.11853 15.6705 4.3295C15.8815 4.54048 16 4.82663 16 5.125Z"
                        fill="currentColor"
                        className="group-hover:fill-[rgba(4,26,48,0.64)] transition-all duration-300"
                      />
                    </svg>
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
