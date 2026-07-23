import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { IoClose } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";
import useDataContext from "../customHooks/useDataContext";
const Header = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

  const [menuOpen, setMenuOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };
  const { cartCount } = useDataContext();
  return (
    <>
      <header className="w-full flex justify-between items-center h-22 border-b border-black/15 shadow-xl px-10 py-2">
        <h1 className="text-[#1A56DB] text-3xl sm:text-4xl lg:text-5xl font-semibold uppercase">
          NILAY & COLLECTION
        </h1>
        <nav className="hidden sm:flex">
          <ul className="flex items-center justify-center gap-10">
            <li className="uppercase font-semibold text-gray-600">
              <NavLink
                className={({ isActive }) =>
                  `uppercase font-bold transition-colors duration-200 tracking-wide text-xl ${isActive
                    ? "text-[#1A56DB] underline underline-offset-4"
                    : "text-slate-600 hover:text-indigo-600"
                  }`
                }
                to="/home"
              >
                Home
              </NavLink>
            </li>
            <li className="uppercase font-semibold text-gray-600">
              <NavLink
                className={({ isActive }) =>
                  `uppercase font-bold transition-colors duration-200 tracking-wide text-xl ${isActive
                    ? "text-[#1A56DB] underline underline-offset-4"
                    : "text-slate-600 hover:text-indigo-600"
                  }`
                }
                to="/home/about"
              >
                About
              </NavLink>
            </li>
            <li className="uppercase font-semibold text-gray-600">
              <NavLink
                className={({ isActive }) =>
                  `uppercase font-bold transition-colors duration-200 tracking-wide text-xl ${isActive
                    ? "text-[#1A56DB] underline underline-offset-4"
                    : "text-slate-600 hover:text-indigo-600"
                  }`
                }
                to="/home/new-arrival"
              >
                new-arrival
              </NavLink>
            </li>
            <li className="uppercase font-semibold text-gray-600">
              <NavLink
                className={({ isActive }) =>
                  `uppercase font-bold transition-colors duration-200 tracking-wide text-xl ${isActive
                    ? "text-[#1A56DB] underline underline-offset-4"
                    : "text-slate-600 hover:text-indigo-600"
                  }`
                }
                to="/home/collections"
              >
                collections
              </NavLink>
            </li>
          </ul>
        </nav>
        <section className="sm:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? (
              <IoClose className="text-3xl" />
            ) : (
              <GiHamburgerMenu className="text-3xl" />
            )}
          </button>
        </section>
        <div className="hidden sm:flex items-center justify-center gap-4">

          {
            user ? (

              <>
                <span className="font-semibold text-gray-700">
                  Hello, {user.name}
                </span>


                <button
                  onClick={() => navigate("/home/account")}
                  className="px-4 py-3 rounded-md border-2 border-[#1A56DB] text-[#1A56DB]"
                >
                  Account
                </button>


                <button
                  onClick={() => navigate("/home/cart")}
                  className="px-4 py-3 rounded-md border-2 border-green-600 text-green-600"
                >
                  Cart 🛒 ({cartCount})
                </button>

                <button
                  onClick={logout}
                  className="px-4 py-3 rounded-md bg-[#1A56DB] text-white"
                >
                  Logout
                </button>

              </>

            ) : (

              <>

                <button
                  onClick={() => navigate("/login")}
                  className="w-28 px-4 py-3 uppercase font-semibold rounded-md border-[#1A56DB] border-2 text-[#1A56DB]"
                >
                  Login
                </button>


                <button
                  onClick={() => navigate("/signup")}
                  className="w-28 px-4 py-3 uppercase font-semibold rounded-md bg-[#1A56DB] text-white"
                >
                  Signup
                </button>

              </>

            )
          }

        </div>
        {/* <div>CART AND ACCOUNT SECTION</div> */}
      </header>
      {menuOpen && (
        <div className="sm:hidden bg-white shadow-lg">
          <ul className="flex flex-col">

            <NavLink
              to="/home"
              onClick={() => setMenuOpen(false)}
              className="px-6 py-4 border-b"
            >
              Home
            </NavLink>

            <NavLink
              to="/home/about"
              onClick={() => setMenuOpen(false)}
              className="px-6 py-4 border-b"
            >
              About
            </NavLink>

            <NavLink
              to="/home/new-arrival"
              onClick={() => setMenuOpen(false)}
              className="px-6 py-4 border-b"
            >
              New Arrival
            </NavLink>

            <NavLink
              to="/home/collections"
              onClick={() => setMenuOpen(false)}
              className="px-6 py-4 border-b"
            >
              Collections
            </NavLink>

            {user ? (
              <>
                <button
                  onClick={() => {
                    navigate("/home/account");
                    setMenuOpen(false);
                  }}
                  className="text-left px-6 py-4 border-b"
                >
                  Account
                </button>

                <button
                  onClick={() => {
                    navigate("/home/cart");
                    setMenuOpen(false);
                  }}
                  className="text-left px-6 py-4 border-b"
                >
                  Cart 🛒
                </button>

                <button
                  onClick={logout}
                  className="text-left px-6 py-4 text-red-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => {
                    navigate("/login");
                    setMenuOpen(false);
                  }}
                  className="text-left px-6 py-4 border-b"
                >
                  Login
                </button>

                <button
                  onClick={() => {
                    navigate("/signup");
                    setMenuOpen(false);
                  }}
                  className="text-left px-6 py-4"
                >
                  Signup
                </button>
              </>
            )}

          </ul>
        </div>
      )}
    </>
  );
};

export default Header;