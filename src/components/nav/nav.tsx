import { useEffect, useState } from "react";
import NavLink from "./nav-link";

interface NavLinkData {
  title: string;
  digits: string;
  textNum: string;
}

const DEFAULT_NAV_LINKS: NavLinkData[] = [
  {
    title: "why",
    digits: "001",
    textNum: "one",
  },
  {
    title: "who",
    digits: "002",
    textNum: "two",
  },
  {
    title: "what",
    digits: "003",
    textNum: "three",
  },
  {
    title: "how",
    digits: "004",
    textNum: "four",
  },
  {
    title: "connect",
    digits: "005",
    textNum: "five",
  },
];

interface NavbarProps {
  title: string;
  navLinks?: NavLinkData[];
}

const Navbar: React.FC<NavbarProps> = ({
  title = "underConstruction",
  navLinks = DEFAULT_NAV_LINKS,
}) => {
  const [open, setOpen] = useState(false);

  // Close the mobile menu on Escape and lock page scroll while it's open
  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="w-full bg-transparent absolute md:relative top-0 z-20">
      <nav className="w-full" aria-label="Primary">
        <div id="nav-title" className="p-5 relative z-20">
          <div className="flex justify-between w-full items-center">
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              className="backdrop-blur-lg bg-[rgba(255,255,255,.05)] cursor-pointer p-6 rounded-[100px] md:hidden"
            >
              <span className="uppercase text-lg font-semibold">
                {open ? "close" : "menu"}
              </span>
            </button>
            <span className="uppercase p-6 text-xl tracking-widest text-white font-semibold font-editorial italic opacity-0 sm:opacity-100 transition duration-700">
              {title}
            </span>
            <ul className="flex max-md:hidden w-2/6 items-center justify-between uppercase font-bold text-xl">
              {/* "connect" is rendered as its own pill below, so skip the last entry */}
              {navLinks.slice(0, -1).map(({ title: linkTitle }) => {
                return (
                  <li
                    className="hover:backdrop-blur-lg hover:bg-[rgba(255,255,255,.05)] cursor-pointer hover:text-green-500 p-6 rounded-[100px]"
                    key={linkTitle}
                  >
                    <a href={`#${linkTitle}`}>{linkTitle}</a>
                  </li>
                );
              })}
            </ul>
            <a
              className="backdrop-blur-lg bg-[rgba(255,255,255,.05)] cursor-pointer p-6 rounded-[100px]"
              href="#connect"
            >
              <span className="uppercase text-lg font-semibold">connect</span>
            </a>
          </div>
        </div>
        <div
          id="mobile-nav"
          className={`bg-blue-500 absolute top-0 h-screen overflow-auto w-screen pt-32 transition-all duration-700 sm:hidden ${open ? "translate-x-0" : "-translate-x-[101%]"}`}
        >
          {navLinks.map(({ title: linkTitle, digits, textNum }) => (
            <NavLink
              title={linkTitle}
              digits={digits}
              textNum={textNum}
              isOpen={open}
              onClick={() => setOpen(false)}
              key={linkTitle}
            />
          ))}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
