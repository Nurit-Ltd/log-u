"use client";
import { navLinks } from "@/data/nav.links";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();

  return (
    <nav className="py-4  z-50   backdrop-blur-lg transition-transform duration-300">
      <div className="container_fluid flex items-center justify-between ">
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
        <ul className="flex items-center gap-4 xl:gap-8 uppercase">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "nav_links",
                pathname === href ? "text-primary" : "text-foreground"
              )}
            >
              {label}
            </Link>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
