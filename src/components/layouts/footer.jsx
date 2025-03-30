import Image from "next/image";
<<<<<<< HEAD
import Linkedin from '../../../public/Linkedin.png'
import Insta from '../../../public/Insta.png'

=======
import { AiOutlineLinkedin } from "react-icons/ai";
import { FaInstagram } from "react-icons/fa";
>>>>>>> 487dae647b19216d8e447dada0d8640af41c6165

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <>
<<<<<<< HEAD
    <footer className="container_fluid  text-white py-6 px-4 md:px-12 ">
     
      <div className=" flex flex-col md:flex-row justify-between items-center">
        <div >
          <Image src="/logo.svg" alt="Log" width={50} height={30} />
          
        </div>

        <div className="flex flex-col md:flex-row  md:items-end gap-x-44 mt-6 md:mt-0">
         
          <div>
            <h4 className="text-gray-300 font-semibold text-sm">OUR OFFICES:</h4>
            <div className="flex  gap-2 mt-2">
              <Image src="/flag1.png" alt="Lisbon" width={50} height={44} />
              <span className="text-gray-400 text-sm">LISBON</span>
            </div>
            <div className="flex  gap-2 mt-1">
              <Image src="/flag2.png" alt="Tallinn" width={50} height={44} />
              <span className="text-gray-400 text-sm">TALLINN</span>
            </div>
          </div>

          
          <div className="flex flex-col gap-2 ">
            <div className="flex items-center justify-between gap-x-16">
              <a href="https://linkedin.com/company/log-u" className=" items-center gap-2 text-gray-400 hover:text-white">
                  <span className="text-sm">LinkedIn</span>
                  <p>/company.log-u</p>
                </a>
                <a href="https://linkedin.com/company/log-u">
                  <div className="bg-[#1F3A6E] p-2 rounded-lg cursor-pointer">
                    <Image 
                        src={Linkedin} 
                        alt=""
                        width={25}
                        height={25}
                      />
                    </div>
                </a>
            </div>
            <hr className="border-[#1F3A6E] my-2" />
              <div className="flex items-center justify-between gap-x-16">
                  <a href="https://instagram.com/log-u" className=" items-center gap-2 text-gray-400 hover:text-white">
                    <span className="text-sm">Instagram</span>
                    <p>/log-u</p>
                  </a>
                  <a href="https://instagram.com/log-u">
                    <div className="bg-[#1F3A6E] p-2 rounded-lg cursor-pointer">
                      <Image 
                          src={Insta} 
                          alt=""
                          width={25}
                          height={25}
                        />
                    </div>
                  </a>
              </div>
=======
      <footer className="bg-[#0B1120] text-white py-6 px-4 md:px-12 lg:px-24">
        <div className="max-w-[1320px] mx-auto flex flex-col md:flex-row justify-between">
          <div className="w-[119px]">
            <Image src="/logo.svg" alt="Log" width={50} height={30} />
          </div>

          <div className="flex flex-row  md:items-end gap-x-44 mt-6 md:mt-0">
            <div>
              <h4 className="text-gray-300 font-semibold text-sm">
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
                className=" items-center justify-between text-gray-400 hover:text-white flex group"
              >
                <span>
                  <span className="text-sm">LinkedIn</span>
                  <p>/company.log-u</p>
                </span>
                <span className="w-[48px] h-[48px] text-gray-400 border border-gray-400 group-hover:border-[#F0F7FE] flex justify-center items-center">
                  <AiOutlineLinkedin />
                </span>
              </a>

              <a
                href="https://instagram.com/log-u"
                className=" items-center justify-between text-gray-400 hover:text-white flex group"
              >
                <span>
                  <span className="text-sm">Instagram</span>
                  <p>/log-u</p>
                </span>
                <span className="w-[48px] h-[48px] text-gray-400 border border-gray-400 group-hover:border-[#F0F7FE] flex justify-center items-center">
                  <FaInstagram />
                </span>
              </a>
            </div>
>>>>>>> 487dae647b19216d8e447dada0d8640af41c6165
          </div>
        </div>
      </footer>
      <div className=" max-w-[1320px] mx-auto text-center ">
        <p className="text-gray-400 text-sm my-3">
          © Log-U {currentYear}. All rights reserved.
        </p>
      </div>
<<<<<<< HEAD
     
        
    </footer>
    <div className="bg-[#071630] py-2">
      <div className=" max-w-[1320px] mx-auto ">
        <p className="text-gray-400 text-sm my-3">© Log-U {currentYear}. All rights reserved.</p>
      </div>
    </div>
=======
>>>>>>> 487dae647b19216d8e447dada0d8640af41c6165
    </>
  );
}
