"use client";
import { navLinks } from "@/data/nav.links";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Sidebar from "./sidebar";

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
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
            <Link
              href="/"
              className="logo"
            >
              <Image
                src="/logo.svg"
                alt="logo"
                width={48}
                height={48}
              />
            </Link>
          </div>
          <ul className="hidden lg:flex items-center gap-4 xl:gap-8 uppercase relative">
            {navLinks.map((item, index) => (
              <li key={index}>
                {item.subLinks ? (
                  <button
                    className={cn(
                      "nav_links group uppercase peer flex items-center gap-1",
                      pathname === item.href
                        ? "text-primary"
                        : "text-foreground"
                    )}
                  >
                    <span className="link_label_wrapper">
                      <span className="link_label">{item?.label}</span>
                      <span className="link_label">{item?.label}</span>
                    </span>
                    <svg
                      className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>

                    <ul className="hidden absolute bottom-0 translate-y-full peer-hover:block group-hover:block z-10 mt-2 bg-background/90 shadow-md rounded-md min-w-40 transition-all duration-500 ease-in-out border border-primary/60 overflow-hidden">
                      {item.subLinks.map((subLink, idx) => (
                        <li
                          key={idx}
                          className="hover:bg-accent"
                        >
                          <Link
                            href={subLink?.href}
                            className="py-2 px-4 hover:text-primary hover:bg-background capitalize block w-full text-left transition-all duration-300 ease-in-out"
                          >
                            {subLink.label || subLink}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </button>
                ) : (
                  <Link
                    href={item?.href}
                    className={cn(
                      "nav_links group",
                      pathname === item.href
                        ? "text-primary"
                        : "text-foreground"
                    )}
                  >
                    <span className="link_label_wrapper">
                      <span className="link_label">{item?.label}</span>
                      <span className="link_label">{item?.label}</span>
                    </span>
                  </Link>
                )}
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
