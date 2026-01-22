import * as motion from "motion/react-client";

const ActiveToggle = ({ isActive, onToggle, isDarkMode }) => {
  return (
    <button
      onClick={onToggle}
      className={
        isActive
          ? isDarkMode
            ? "toggle-btn-active-dark"
            : "toggle-btn-active-light"
          : isDarkMode
            ? "toggle-btn-inactive-dark"
            : "toggle-btn-inactive-light"
      }
    >
      <motion.div
        className="toggle-ball"
        layout
        transition={{
          type: "spring",
          visualDuration: 0.2,
          bounce: 0.2,
        }}
      />
    </button>
  );
};

export default ActiveToggle;
