import ActiveToggle from "./ActiveToggle.jsx";
import { RemoveBtn } from "./Btn.jsx";

const ExtensionCards = ({ extension, onDelete, onToggle, isDarkMode }) => {
  return (
    <div className={isDarkMode ? "card" : "light-card"}>
      <div className="flex gap-4">
        <img
          className="w-14 h-14"
          src={`${import.meta.env.BASE_URL}${extension.logo}`}
          alt={extension.name}
        />
        <aside>
          <h2 className="text-lg font-semibold">{extension.name}</h2>
          <p>{extension.description}</p>
        </aside>
      </div>

      <div className="flex justify-between items-center">
        <RemoveBtn
          isDarkMode={isDarkMode}
          onDelete={() => onDelete(extension.name)}
        />

        <ActiveToggle
          isActive={extension.isActive}
          onToggle={() => onToggle(extension.name)}
          isDarkMode={isDarkMode}
        />
      </div>
    </div>
  );
};

export default ExtensionCards;
