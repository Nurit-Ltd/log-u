import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="py-4">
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
        <ul className="flex items-center gap-4  xl:gap-8 uppercase">
          <Link className="nav_links" href="/about-us">About us</Link>
          <Link className="nav_links" href="/services">Services</Link>
          <Link className="nav_links" href="/projects">Projects</Link>
          <Link className="nav_links" href="/insights">Insights</Link>
          <Link className="nav_links" href="/foundation">Foundation</Link>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
