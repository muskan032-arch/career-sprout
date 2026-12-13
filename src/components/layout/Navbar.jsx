import { Link, NavLink } from "react-router-dom";
import { Menu, X, Moon, Sun } from "lucide-react";
import { useState } from "react";

import { useTheme } from "../../context/ThemeContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Careers", path: "/careers" },
    { name: "Resources", path: "/resources" },
    { name: "Assessment", path: "/assessment" },
    { name: "About", path: "/about" },
  ];

  return (
    <header
      className="
        sticky top-0 z-50
        border-b border-slate-200
        bg-white/90
        backdrop-blur-lg
        transition-colors

        dark:border-slate-800
        dark:bg-slate-950/90
      "
    >
      <nav className="mx-auto max-w-7xl px-6">

        <div className="flex h-20 items-center justify-between">

          {/* LOGO */}

          <Link
            to="/"
            className="flex items-center gap-3"
          >
            <div
              className="
                flex h-11 w-11
                items-center justify-center
                rounded-2xl
                bg-indigo-100
                text-xl

                dark:bg-indigo-500/20
              "
            >
              🌱
            </div>

            <div>
              <h1
                className="
                  text-lg font-bold
                  text-slate-900

                  dark:text-white
                "
              >
                CareerSprout
              </h1>

              <p
                className="
                  text-[9px]
                  font-bold
                  tracking-widest
                  text-indigo-600

                  dark:text-indigo-400
                "
              >
                GROW • LEARN • ACHIEVE
              </p>
            </div>
          </Link>


          {/* DESKTOP NAVIGATION */}

          <div className="hidden items-center gap-8 md:flex">

            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `
                    text-sm font-medium
                    transition-colors

                    ${
                      isActive
                        ? "text-indigo-600 dark:text-indigo-400"
                        : `
                          text-slate-600
                          hover:text-indigo-600

                          dark:text-slate-300
                          dark:hover:text-indigo-400
                        `
                    }
                  `
                }
              >
                {item.name}
              </NavLink>
            ))}

          </div>


          {/* DESKTOP ACTIONS */}

          <div className="hidden items-center gap-4 md:flex">

            {/* THEME TOGGLE */}

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="
                flex h-10 w-10
                items-center justify-center
                rounded-xl

                border border-slate-200
                text-slate-700

                transition-all
                hover:bg-slate-100

                dark:border-slate-700
                dark:text-yellow-400
                dark:hover:bg-slate-800
              "
            >
              {theme === "dark" ? (
                <Sun size={19} />
              ) : (
                <Moon size={19} />
              )}
            </button>


            {/* LOGIN */}

            <Link
              to="/Login"
              className="
                text-sm font-semibold
                text-slate-700
                transition

                hover:text-indigo-600

                dark:text-slate-300
                dark:hover:text-indigo-400
              "
            >
              Login
            </Link>


            {/* GET STARTED */}

            <Link
              to="/Login"
              className="
                rounded-xl
                bg-indigo-600
                px-5 py-2.5

                text-sm font-semibold
                text-white

                transition
                hover:bg-indigo-700
              "
            >
              Get Started
            </Link>

          </div>


          {/* MOBILE BUTTONS */}

          <div className="flex items-center gap-2 md:hidden">

            {/* MOBILE THEME TOGGLE */}

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="
                flex h-10 w-10
                items-center justify-center
                rounded-xl

                border border-slate-200
                text-slate-700

                dark:border-slate-700
                dark:text-yellow-400
              "
            >
              {theme === "dark" ? (
                <Sun size={19} />
              ) : (
                <Moon size={19} />
              )}
            </button>


            {/* MENU BUTTON */}

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="
                rounded-xl
                p-2

                text-slate-700
                transition

                hover:bg-slate-100

                dark:text-slate-300
                dark:hover:bg-slate-800
              "
            >
              {menuOpen ? (
                <X size={24} />
              ) : (
                <Menu size={24} />
              )}
            </button>

          </div>

        </div>


        {/* MOBILE MENU */}

        {menuOpen && (

          <div
            className="
              border-t border-slate-200
              py-5

              dark:border-slate-800
            "
          >

            <div className="flex flex-col gap-2">

              {navItems.map((item) => (

                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `
                      rounded-xl
                      px-4 py-3
                      text-sm font-medium

                      transition

                      ${
                        isActive
                          ? `
                            bg-indigo-50
                            text-indigo-700

                            dark:bg-indigo-500/10
                            dark:text-indigo-400
                          `
                          : `
                            text-slate-600
                            hover:bg-slate-50

                            dark:text-slate-300
                            dark:hover:bg-slate-800
                          `
                      }
                    `
                  }
                >
                  {item.name}
                </NavLink>

              ))}


              {/* MOBILE LOGIN / REGISTER */}

              <div
                className="
                  mt-3
                  border-t border-slate-200
                  pt-4

                  dark:border-slate-800
                "
              >

                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="
                    block rounded-xl
                    px-4 py-3

                    text-sm font-semibold
                    text-slate-700

                    dark:text-slate-300
                  "
                >
                  Login
                </Link>


                <Link
                  to="/register"
                  onClick={() => setMenuOpen(false)}
                  className="
                    mt-2 block
                    rounded-xl
                    bg-indigo-600

                    px-4 py-3
                    text-center

                    text-sm font-semibold
                    text-white

                    transition
                    hover:bg-indigo-700
                  "
                >
                  Get Started
                </Link>

              </div>

            </div>

          </div>

        )}

      </nav>
    </header>
  );
}

export default Navbar;