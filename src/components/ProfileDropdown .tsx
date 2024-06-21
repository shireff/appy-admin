import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/context";
import Button from "./ui/Button";
import { useTranslation } from "react-i18next";

const ProfileDropdown = ({ handleLogout }) => {
  const { t } = useTranslation();

  const [isOpen, setIsOpen] = useState(false);
  const { userName, setUserName } = useContext(AuthContext);

  useEffect(() => {
    const user = localStorage.getItem("userName");
    if (user) {
      setUserName(JSON.parse(user));
    }
  }, [setUserName]);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="relative inline-block text-left">
      <div>
        <button
          type="button"
          className="inline-flex items-center justify-center w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none"
          id="menu-button"
          aria-expanded="true"
          aria-haspopup="true"
          onClick={toggleDropdown}
        >
          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center mr-2">
            <span className="text-black font-bold">{t("MR")}</span>
          </div>
          <span className="mr-2 text-lg ">
            {t(`${userName}`) || t("Profile")}
          </span>
          <svg
            className="h-5 w-5"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>

      {isOpen && (
        <div
          className="origin-top-right absolute right-0 mt-2 w-full rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none"
          role="menu"
          aria-orientation="vertical"
          aria-labelledby="menu-button"
        >
          <div className="py-1" role="none">
            <Button
              variant="danger"
              size="sm"
              fullWidth
              onClick={handleLogout}
              className="text-gray-700 block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
              role="menuitem"
              id="menu-item-0"
            >
              {t("Logout")}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileDropdown;
