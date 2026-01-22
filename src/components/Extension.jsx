import data from "../Data/data.json";
import ExtensionCards from "./ExtensionCards.jsx";
import Btn from "./Btn.jsx";
import { useMemo, useState } from "react";

const Extension = ({ isDarkMode }) => {
  const [extensions, setExtensions] = useState(data);
  const [filter, setFilter] = useState("all"); // all | active | inactive

  const filteredExtensions = useMemo(() => {
    if (filter === "active") {
      return extensions.filter((ext) => ext.isActive);
    }
    if (filter === "inactive") {
      return extensions.filter((ext) => !ext.isActive);
    }
    return extensions;
  }, [extensions, filter]);

  const deleteExtension = (name) => {
    setExtensions((prev) => prev.filter((ext) => ext.name !== name));
  };

  const toggleExtension = (name) => {
    setExtensions((prev) =>
      prev.map((ext) =>
        ext.name === name ? { ...ext, isActive: !ext.isActive } : ext,
      ),
    );
  };

  return (
    <div
      className={
        isDarkMode
          ? "pb-8 font-noto text-neutral-50 xl:max-w-7xl xl:mx-auto xl:px-0"
          : "pb-8 font-noto text-neutral-900 xl:max-w-7xl xl:mx-auto xl:px-0"
      }
    >
      <nav className="flex flex-col items-center gap-3 mb-6 xl:flex-row xl:justify-between md:max-w-5xl lg:max-w-6xl lg:mx-auto xl:max-w-6xl 2xl:max-w-7xl 2xl:mx-auto">
        <h1 className="font-bold text-4xl text-center my-4">Extensions List</h1>
        <div className="flex justify-center gap-3">
          <Btn
            all={() => setFilter("all")}
            active={() => setFilter("active")}
            inactive={() => setFilter("inactive")}
            isDarkMode={isDarkMode}
          />
        </div>
      </nav>

      <div className="grid gap-4 px-4 md:grid-cols-2 xl:grid-cols-3 xl:px-0 md:max-w-5xl lg:max-w-6xl lg:mx-auto xl:max-w-6xl 2xl:max-w-7xl 2xl:mx-auto">
        {filteredExtensions.map((extension) => (
          <ExtensionCards
            key={extension.name}
            extension={extension}
            onDelete={deleteExtension}
            onToggle={toggleExtension}
            isDarkMode={isDarkMode}
          />
        ))}
      </div>
    </div>
  );
};

export default Extension;
