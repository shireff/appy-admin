import React, { useContext, useState } from "react";
import { AuthContext } from "../../context/context";
import ProfileDropdown from "../ProfileDropdown ";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
const NavClass =
  "block py-2 pr-4 pl-3 rounded bg-primary-700 lg:bg-transparent lg:text-primary-700 lg:p-0";
const Navbar = () => {
  const { logout } = useContext(AuthContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
  };

  const { i18n, t } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <header className="border-b border-[#f2751a]">
      <nav className="bg-white border-gray-200 px-4 lg:px-6 py-2.5">
        <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
          <NavLink to="/" className="flex items-center">
            <span className="self-center text-xl font-semibold whitespace-nowrap">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="83"
                height="45"
                viewBox="0 0 83 45"
                fill="none"
                className="injected-svg"
                data-src="/assets/Appy-main-logo-f2dd98b4.svg"
                xmlnsXlink="http://www.w3.org/1999/xlink"
                role="img"
              >
                <path
                  d="M1.08 22.76C2.88 22.68 4.52 22.6 6.04 22.48C8.84 12.52 14.72 0.519998 17.76 0.519998C19 0.519998 23.12 0.879998 23.52 3C26.16 13.56 28.6 29.28 34.12 33.76C32.52 35.6 31.08 36.36 29.76 36.36C26.92 36.36 24.64 32.76 22.88 28.08C18.92 28.08 14.96 27.92 11.72 27.76C10.68 31 9.92 33.8 9.56 35.76C6.08 35.48 4.48 33.72 4.48 31.44C4.48 30.28 4.64 28.88 4.88 27.4C4.44 27.36 4.12 27.32 4.12 27.32C2.92 27.32 0.64 26.44 0.64 24.4C0.64 23.92 0.76 23.36 1.08 22.76ZM18.48 10.56H18.24C16.64 14.24 15.12 18.12 13.76 21.84C16.76 21.48 18.88 21.04 20.6 20.48C19.64 16.64 18.92 12.92 18.48 10.56ZM41.7053 35.8C40.4253 35.8 39.3853 35.2 38.6653 34.52C38.6253 35.12 38.6253 35.72 38.6253 36.32C38.6253 38.8 38.8253 40.92 39.6253 42.76C39.6253 42.76 36.5053 44.48 34.3853 44.48C33.2653 44.48 32.4253 44.04 32.4253 42.6C32.4253 38.2 33.4653 35.84 33.4653 29.16C33.4653 26.88 33.6253 24.64 33.6253 22.68C33.6253 20.4 33.3853 18.44 32.3453 17.2C34.5853 16.48 36.1053 16 37.1453 16C38.7853 16 39.1853 17.16 39.1853 20.2C41.2653 16.72 43.0653 16.28 44.6653 16.28C47.8653 16.28 49.3053 19.72 49.3053 23.68C49.3053 29.2 46.5053 35.8 41.7053 35.8ZM38.7853 31.16L38.7453 32.28C41.8253 31.84 43.1853 26.56 43.1853 23.32C43.1853 21.92 42.9053 20.92 42.4253 20.92C41.1853 20.92 38.8253 23.84 38.7853 31.16ZM58.3459 35.8C57.0659 35.8 56.0259 35.2 55.3059 34.52C55.2659 35.12 55.2659 35.72 55.2659 36.32C55.2659 38.8 55.4659 40.92 56.2659 42.76C56.2659 42.76 53.1459 44.48 51.0259 44.48C49.9059 44.48 49.0659 44.04 49.0659 42.6C49.0659 38.2 50.1059 35.84 50.1059 29.16C50.1059 26.88 50.2659 24.64 50.2659 22.68C50.2659 20.4 50.0259 18.44 48.9859 17.2C51.2259 16.48 52.7459 16 53.7859 16C55.4259 16 55.8259 17.16 55.8259 20.2C57.9059 16.72 59.7059 16.28 61.3059 16.28C64.5059 16.28 65.9459 19.72 65.9459 23.68C65.9459 29.2 63.1459 35.8 58.3459 35.8ZM55.4259 31.16L55.3859 32.28C58.4659 31.84 59.8259 26.56 59.8259 23.32C59.8259 21.92 59.5459 20.92 59.0659 20.92C57.8259 20.92 55.4659 23.84 55.4259 31.16ZM75.7866 18.48C75.7866 18.48 78.3866 17.6 80.3866 17.6C81.5866 17.6 82.5866 17.92 82.5866 19C82.5866 22.6 81.7866 29.28 81.2266 36.12C80.7866 41.48 75.1066 44.24 70.7466 44.24C67.9466 44.24 65.7066 43.12 65.7066 40.8C65.7066 39.64 66.6666 38.64 68.9466 37.64C69.2266 38.76 71.3466 40.68 73.2666 40.68C74.9866 40.68 76.5466 39.12 76.5466 34.08V30.72C75.4666 34.24 73.8666 35.96 72.2266 35.96C67.7066 35.96 66.7066 30.88 66.7066 26.16C66.7066 22.92 67.1866 19.84 67.3466 18.8C67.3466 18.8 67.7066 17.4 70.8266 17.4C71.5866 17.4 72.5066 17.48 73.6266 17.68C72.9466 20.56 72.6666 23 72.6666 24.92C72.6666 28 73.3866 29.76 74.3466 29.76C74.9866 29.76 75.7866 28.92 76.5466 27C76.5066 23.12 76.3066 19.36 75.7866 18.48Z"
                  fill="#F2751A"
                ></path>
              </svg>
            </span>
          </NavLink>
          <div className="flex items-center lg:order-2 lg:hidden">
            <button
              data-collapse-toggle="mobile-menu-2"
              type="button"
              className="inline-flex items-center p-2 ml-1 text-sm text-gray-500 rounded-lg lg:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200"
              aria-controls="mobile-menu-2"
              aria-expanded={isMenuOpen}
              onClick={toggleMenu}
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className={`w-6 h-6 ${isMenuOpen ? "hidden" : "block"}`}
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                  clipRule="evenodd"
                ></path>
              </svg>
              <svg
                className={`w-6 h-6 ${isMenuOpen ? "block" : "hidden"}`}
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                ></path>
              </svg>
            </button>
          </div>
          <div className="hidden lg:flex items-center lg:order-2">
            <select
              className="p-2 mr-2 rounded-md border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-300 ease-in-out"
              onChange={(e) => changeLanguage(e.target.value)}
              defaultValue={i18n.language}
            >
              <option
                className="bg-white text-gray-700 hover:bg-blue-100"
                value="en"
              >
                EN
              </option>
              <option
                className="bg-white text-gray-700 hover:bg-blue-100"
                value="pl"
              >
                PL
              </option>
            </select>

            <ProfileDropdown handleLogout={handleLogout} />
          </div>
          <div
            className={`${
              isMenuOpen ? "block" : "hidden"
            } justify-between items-center w-full lg:flex lg:w-auto lg:order-1`}
            id="mobile-menu-2"
          >
            <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
              <li className="lg:hidden mt-2">
                <ProfileDropdown handleLogout={handleLogout} />
              </li>
              <li className="lg:hidden mt-2">
                <select
                  className="p-2 rounded-md border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-300 ease-in-out"
                  onChange={(e) => changeLanguage(e.target.value)}
                  defaultValue={i18n.language}
                >
                  <option
                    className="bg-white text-gray-700 hover:bg-blue-100"
                    value="en"
                  >
                    EN
                  </option>
                  <option
                    className="bg-white text-gray-700 hover:bg-blue-100"
                    value="pl"
                  >
                    PL
                  </option>
                </select>
              </li>

              <li>
                <NavLink
                  onClick={closeMenu}
                  to="/"
                  className={NavClass}
                  aria-current="page"
                >
                  {t("Businesses")}
                </NavLink>
              </li>
              <li>
                <NavLink
                  onClick={closeMenu}
                  to="users"
                  className={NavClass}
                  aria-current="page"
                >
                  {t("Users")}
                </NavLink>
              </li>
              <li>
                <NavLink
                  onClick={closeMenu}
                  to="activities"
                  className={NavClass}
                  aria-current="page"
                >
                  {t("Activities")}
                </NavLink>
              </li>
              <li>
                <NavLink
                  onClick={closeMenu}
                  to="contactForm"
                  className={NavClass}
                  aria-current="page"
                >
                  {t("Contact Form")}
                </NavLink>
              </li>
              <li>
                <NavLink
                  onClick={closeMenu}
                  to="country"
                  className={NavClass}
                  aria-current="page"
                >
                  {t("Country")}
                </NavLink>
              </li>
              <li>
                <NavLink
                  onClick={closeMenu}
                  to="city"
                  className={NavClass}
                  aria-current="page"
                >
                  {t("City")}
                </NavLink>
              </li>
              <li>
                <NavLink
                  onClick={closeMenu}
                  to="dashboard"
                  className={NavClass}
                  aria-current="page"
                >
                  {t("Dashboard")}
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

{
  /* <header className="border-b border-[#f2751a]">
  <nav className="bg-white border-gray-200 px-4 lg:px-6 py-2.5">
    <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
      <NavLink to="/" className="flex items-center">
        <span className="self-center text-xl font-semibold whitespace-nowrap">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="83"
            height="45"
            viewBox="0 0 83 45"
            fill="none"
            className="injected-svg"
            data-src="/assets/Appy-main-logo-f2dd98b4.svg"
            xmlnsXlink="http://www.w3.org/1999/xlink"
            role="img"
          >
            <path
              d="M1.08 22.76C2.88 22.68 4.52 22.6 6.04 22.48C8.84 12.52 14.72 0.519998 17.76 0.519998C19 0.519998 23.12 0.879998 23.52 3C26.16 13.56 28.6 29.28 34.12 33.76C32.52 35.6 31.08 36.36 29.76 36.36C26.92 36.36 24.64 32.76 22.88 28.08C18.92 28.08 14.96 27.92 11.72 27.76C10.68 31 9.92 33.8 9.56 35.76C6.08 35.48 4.48 33.72 4.48 31.44C4.48 30.28 4.64 28.88 4.88 27.4C4.44 27.36 4.12 27.32 4.12 27.32C2.92 27.32 0.64 26.44 0.64 24.4C0.64 23.92 0.76 23.36 1.08 22.76ZM18.48 10.56H18.24C16.64 14.24 15.12 18.12 13.76 21.84C16.76 21.48 18.88 21.04 20.6 20.48C19.64 16.64 18.92 12.92 18.48 10.56ZM41.7053 35.8C40.4253 35.8 39.3853 35.2 38.6653 34.52C38.6253 35.12 38.6253 35.72 38.6253 36.32C38.6253 38.8 38.8253 40.92 39.6253 42.76C39.6253 42.76 36.5053 44.48 34.3853 44.48C33.2653 44.48 32.4253 44.04 32.4253 42.6C32.4253 38.2 33.4653 35.84 33.4653 29.16C33.4653 26.88 33.6253 24.64 33.6253 22.68C33.6253 20.4 33.3853 18.44 32.3453 17.2C34.5853 16.48 36.1053 16 37.1453 16C38.7853 16 39.1853 17.16 39.1853 20.2C41.2653 16.72 43.0653 16.28 44.6653 16.28C47.8653 16.28 49.3053 19.72 49.3053 23.68C49.3053 29.2 46.5053 35.8 41.7053 35.8ZM38.7853 31.16L38.7453 32.28C41.8253 31.84 43.1853 26.56 43.1853 23.32C43.1853 21.92 42.9053 20.92 42.4253 20.92C41.1853 20.92 38.8253 23.84 38.7853 31.16ZM58.3459 35.8C57.0659 35.8 56.0259 35.2 55.3059 34.52C55.2659 35.12 55.2659 35.72 55.2659 36.32C55.2659 38.8 55.4659 40.92 56.2659 42.76C56.2659 42.76 53.1459 44.48 51.0259 44.48C49.9059 44.48 49.0659 44.04 49.0659 42.6C49.0659 38.2 50.1059 35.84 50.1059 29.16C50.1059 26.88 50.2659 24.64 50.2659 22.68C50.2659 20.4 50.0259 18.44 48.9859 17.2C51.2259 16.48 52.7459 16 53.7859 16C55.4259 16 55.8259 17.16 55.8259 20.2C57.9059 16.72 59.7059 16.28 61.3059 16.28C64.5059 16.28 65.9459 19.72 65.9459 23.68C65.9459 29.2 63.1459 35.8 58.3459 35.8ZM55.4259 31.16L55.3859 32.28C58.4659 31.84 59.8259 26.56 59.8259 23.32C59.8259 21.92 59.5459 20.92 59.0659 20.92C57.8259 20.92 55.4659 23.84 55.4259 31.16ZM75.7866 18.48C75.7866 18.48 78.3866 17.6 80.3866 17.6C81.5866 17.6 82.5866 17.92 82.5866 19C82.5866 22.6 81.7866 29.28 81.2266 36.12C80.7866 41.48 75.1066 44.24 70.7466 44.24C67.9466 44.24 65.7066 43.12 65.7066 40.8C65.7066 39.64 66.6666 38.64 68.9466 37.64C69.2266 38.76 71.3466 40.68 73.2666 40.68C74.9866 40.68 76.5466 39.12 76.5466 34.08V30.72C75.4666 34.24 73.8666 35.96 72.2266 35.96C67.7066 35.96 66.7066 30.88 66.7066 26.16C66.7066 22.92 67.1866 19.84 67.3466 18.8C67.3466 18.8 67.7066 17.4 70.8266 17.4C71.5866 17.4 72.5066 17.48 73.6266 17.68C72.9466 20.56 72.6666 23 72.6666 24.92C72.6666 28 73.3866 29.76 74.3466 29.76C74.9866 29.76 75.7866 28.92 76.5466 27C76.5066 23.12 76.3066 19.36 75.7866 18.48Z"
              fill="#F2751A"
            ></path>
          </svg>
        </span>
      </NavLink>
      <div className="flex items-center lg:order-2">
        <select
          className="p-2 rounded-sm"
          onChange={(e) => changeLanguage(e.target.value)}
          defaultValue={i18n.language}
        >
          <option value="en">EN</option>
          <option value="pl">PL</option>
        </select>
        <ProfileDropdown handleLogout={handleLogout} />
        <button
          data-collapse-toggle="mobile-menu-2"
          type="button"
          className="inline-flex items-center p-2 ml-1 text-sm text-gray-500 rounded-lg lg:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200"
          aria-controls="mobile-menu-2"
          aria-expanded={isMenuOpen}
          onClick={toggleMenu}
        >
          <span className="sr-only">Open main menu</span>
          <svg
            className={`w-6 h-6 ${isMenuOpen ? "hidden" : "block"}`}
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
              clipRule="evenodd"
            ></path>
          </svg>
          <svg
            className={`w-6 h-6 ${isMenuOpen ? "block" : "hidden"}`}
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
              clipRule="evenodd"
            ></path>
          </svg>
        </button>
      </div>
      <div
        className={`${
          isMenuOpen ? "block" : "hidden"
        } justify-between items-center w-full lg:flex lg:w-auto lg:order-1`}
        id="mobile-menu-2"
      >
        <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
          <li>
            <NavLink
              onClick={closeMenu}
              to="/"
              className={NavClass}
              aria-current="page"
            >
              {t("Businesses")}
            </NavLink>
          </li>
          <li>
            <NavLink
              onClick={closeMenu}
              to="users"
              className={NavClass}
              aria-current="page"
            >
              {t("Users")}
            </NavLink>
          </li>
          <li>
            <NavLink
              onClick={closeMenu}
              to="activities"
              className={NavClass}
              aria-current="page"
            >
              {t("Activities")}
            </NavLink>
          </li>
          <li>
            <NavLink
              onClick={closeMenu}
              to="contactForm"
              className={NavClass}
              aria-current="page"
            >
              {t("Contact Form")}
            </NavLink>
          </li>
          <li>
            <NavLink
              onClick={closeMenu}
              to="country"
              className={NavClass}
              aria-current="page"
            >
              {t("Country")}
            </NavLink>
          </li>
          <li>
            <NavLink
              onClick={closeMenu}
              to="city"
              className={NavClass}
              aria-current="page"
            >
              {t("City")}
            </NavLink>
          </li>
          <li>
            <NavLink
              onClick={closeMenu}
              to="dashboard"
              className={NavClass}
              aria-current="page"
            >
              {t("Dashboard")}
            </NavLink>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</header>; */
}
