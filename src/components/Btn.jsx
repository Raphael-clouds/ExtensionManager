import React, { useState } from "react";

const Btn = ({
  all, // Callback to show all items
  active, // Callback to filter active items
  inactive, // Callback to filter inactive items
  isDarkMode, // Current theme for styling
}) => {
  // Local tab state: 1=All, 2=Active, 3=Inactive
  const [activeExtensions, setActiveExtension] = useState(1);

  const handleActiveExtensions = (id) => {
    setActiveExtension(id);
  };

  return (
    <>
      <button
        type="button"
        className={
          activeExtensions === 1
            ? isDarkMode
              ? "nav-button active-btn"
              : "nav-button-light active-btn-light"
            : isDarkMode
              ? "nav-button"
              : "nav-button-light"
        }
        onClick={() => {
          handleActiveExtensions(1); // Mark "All" as selected
          all(); // Trigger parent filter: show all
        }}
      >
        All
      </button>
      <button
        type="button"
        className={
          activeExtensions === 2
            ? isDarkMode
              ? "nav-button active-btn"
              : "nav-button-light active-btn-light"
            : isDarkMode
              ? "nav-button"
              : "nav-button-light"
        }
        onClick={() => {
          handleActiveExtensions(2); // Mark "Active" as selected
          active(); // Trigger parent filter: active only
        }}
      >
        Active
      </button>
      <button
        type="button"
        className={
          activeExtensions === 3
            ? isDarkMode
              ? "nav-button active-btn"
              : "nav-button-light active-btn-light"
            : isDarkMode
              ? "nav-button"
              : "nav-button-light"
        }
        onClick={() => {
          handleActiveExtensions(3); // Mark "Inactive" as selected
          inactive(); // Trigger parent filter: inactive only
        }}
      >
        Inactive
      </button>
    </>
  );
};

export default Btn;

export const RemoveBtn = ({ isDarkMode, onDelete }) => {
  const handleClick = () => {
    onDelete();
  };

  return (
    <button
      type="button"
      className={isDarkMode ? "remove-button-dark" : "remove-button-light"}
      onClick={handleClick}
    >
      Remove
    </button>
  );
};
