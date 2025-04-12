"use client";
import { navLinks } from "@/data/nav.links";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Sidebar from "./sidebar";

const Navbar = () => {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const controlNavbar = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY) {
        setIsVisible(false); // Scrolling down
      } else {
        setIsVisible(true); // Scrolling up
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", controlNavbar);
    return () => window.removeEventListener("scroll", controlNavbar);
  }, [lastScrollY]);

  return (
    <div className="mb-20">
      <nav
        className={cn(
          "py-4 bg-background/60 backdrop-blur transform transition-transform duration-700 ease-in-out fixed left-0 right-0 z-50 shadow-md",
          isVisible ? "top-0" : "-top-full"
        )}
      >
        <div className="container_fluid flex items-center justify-between">
          <div>
            <Link href="/" className="logo">
              <Image src="/logo.svg" alt="logo" width={48} height={48} />
            </Link>
          </div>
          <ul className="hidden lg:flex items-center gap-4 xl:gap-8 uppercase relative">
            {navLinks.map((item, index) => (
              <li key={index}>
                <Link
                  href={item?.href}
                  className={cn(
                    "nav_links group",
                    pathname === item.href ? "text-primary" : "text-foreground"
                  )}
                >
                  <span className="link_label_wrapper">
                    <span className="link_label">{item?.label}</span>
                    <span className="link_label">{item?.label}</span>
                  </span>

                  {item.subLinks && (
                    <ul className="hidden absolute bottom-0 translate-y-full group-hover:block z-10 mt-2 bg-background shadow-md rounded-md min-w-40 transition-all duration-500 ease-in-out">
                      {item.subLinks.map((subLink, idx) => (
                        <li key={idx} className="hover:bg-accent">
                          <Link
                            href={subLink.href || "#"}
                            className="py-2 px-4"
                          >
                            {subLink.label || subLink}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {/* mobile sidebar */}
          <div className="lg:hidden">
            <Sidebar pathname={pathname} />
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
