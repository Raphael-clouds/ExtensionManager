import React from "react";
import DarkLogo from "../../public/images/DarkLogo";
import LightLogo from "../../public/images/LightLogo";
import sunLogo from "../../public/images/icon-sun.svg";
import moonLogo from "../../public/images/icon-moon.svg";

const Header = ({
  isDarkMode, // Current theme state
  setIsDarkMode, // Setter to toggle theme
}) => {
  // Toggle theme between dark and light
  const handleToggle = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <header
      className={
        isDarkMode
          ? "bg-header-bg flex items-center py-3 px-3 mb-6 mx-4 rounded-xl justify-between md:max-w-5xl lg:max-w-6xl lg:mx-auto xl:max-w-6xl 2xl:max-w-7xl 2xl:mx-auto"
          : "bg-header-bg-light flex items-center py-3 px-3 mb-6 mx-4 rounded-xl justify-between md:max-w-5xl lg:max-w-6xl lg:mx-auto xl:max-w-6xl 2xl:max-w-7xl 2xl:mx-autoshadow-md shadow-neutral-500/15"
      }
    >
      {/* Swap logo based on theme */}
      {isDarkMode ? <LightLogo /> : <DarkLogo />}
      <button
        onClick={handleToggle} // Toggle theme on click
        className={
          isDarkMode
            ? "cursor-pointer bg-header-btn-bg p-3 rounded-xl transition-all focus:outline-2 focus:outline-offset-2 focus:outline-red-500 hover:bg-neutral-400/40"
            : "cursor-pointer bg-neutral-400/25 p-3 rounded-xl transition-all focus:outline-2 focus:outline-offset-2 focus:outline-red-500 hover:bg-neutral-400/55"
        }
      >
        {/* Icon reflects the next intended theme */}
        <img src={isDarkMode ? sunLogo : moonLogo} alt="Sun Icon" />
      </button>
    </header>
  );
};

export default Header;
