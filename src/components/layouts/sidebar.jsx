import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navLinks } from "@/data/nav.links";
import { cn } from "@/lib/utils";
import { ChevronDown, Minus } from "lucide-react";
import { MenuIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const Sidebar = ({ pathname }) => {
  // Initialize with 0 to show the first submenu by default
  // You can set it to another index if you want a different submenu to be open
  const [openSubmenu, setOpenSubmenu] = useState(0);

  const toggleSubmenu = (index) => {
    setOpenSubmenu(openSubmenu === index ? null : index);
  };

  return (
    <Sheet>
      <SheetTrigger>
        <MenuIcon />
      </SheetTrigger>
      <SheetContent>
        <SheetHeader className="text-left">
          <SheetTitle></SheetTitle>
          <SheetDescription></SheetDescription>
          <ul className="flex flex-col gap-4 uppercase">
            {navLinks.map((item, index) => (
              <li
                key={index}
                className="w-full"
              >
                {item.subLinks ? (
                  <div className="space-y-2">
                    <button
                      onClick={() => toggleSubmenu(index)}
                      className={cn(
                        "w-full pt-2 flex px-2 items-center justify-between uppercase text-left",
                        pathname === item.href
                          ? "text-primary"
                          : "text-foreground"
                      )}
                    >
                      {item.label}
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform duration-200",
                          openSubmenu === index ? "rotate-180" : ""
                        )}
                      />
                    </button>
                    <div
                      className={cn(
                        "overflow-hidden transition-all duration-300 ease-in-out",
                        openSubmenu === index ? "max-h-[500px]" : "max-h-0"
                      )}
                    >
                      <ul className="pl-4 space-y-2">
                        {item.subLinks.map((subLink, idx) => (
                          <li key={idx} className="flex items-center">
                          <Minus size={12}/>  <Link
                              href={subLink.href}
                              className={cn(
                                "nav_links block py-2 capitalize",
                                pathname === subLink.href
                                  ? "text-primary"
                                  : "text-foreground"
                              )}
                            >
                              {subLink.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className={cn(
                      "nav_links block",
                      pathname === item.href
                        ? "text-primary"
                        : "text-foreground"
                    )}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  );
};

export default Sidebar;
