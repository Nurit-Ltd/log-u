import Image from "next/image";
import { Facebook, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0B1120] text-white py-6 px-4 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
        {/* Left Side: Logo and Copyright */}
        <div className="flex flex-col items-center md:items-start">
          <Image src="/logo.png" alt="Log" width={80} height={40} />
          <p className="text-gray-400 text-sm mt-2">© Log-U 2025. All rights reserved.</p>
        </div>

        {/* Right Side: Locations & Social Links */}
        <div className="flex flex-col md:flex-row items-center md:items-end gap-6 mt-6 md:mt-0">
          {/* Office Locations */}
          <div>
            <h4 className="text-gray-300 font-semibold text-sm">OUR OFFICES:</h4>
            <div className="flex items-center gap-2 mt-2">
              <Image src="/portugal-flag.png" alt="Lisbon" width={20} height={14} />
              <span className="text-gray-400 text-sm">LISBON</span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <Image src="/estonia-flag.png" alt="Tallinn" width={20} height={14} />
              <span className="text-gray-400 text-sm">TALLINN</span>
            </div>
          </div>

          {/* Social Media Links */}
          <div className="flex flex-col gap-2">
            <a href="https://linkedin.com/company/log-u" className="flex items-center gap-2 text-gray-400 hover:text-white">
              <Facebook size={16} />
              <span className="text-sm">LinkedIn</span>
            </a>
            <a href="https://instagram.com/log-u" className="flex items-center gap-2 text-gray-400 hover:text-white">
              <Instagram size={16} />
              <span className="text-sm">Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
