import React from "react";

const FilterBar = ({ filters, setFilters }) => {
  const types = ["", "Kurta", "Dress", "Top", "Fabric", "Accessory", "Shirt"];
  const brands = [
    "",
    "Khaadi",
    "Sana Safinaz",
    "Gul Ahmed",
    "Alkaram Studio",
    "Maria B",
    "Sapphire",
    "Beechtree",
    "Nishat Linen",
  ];
  const fabrics = ["", "Lawn", "Chiffon", "Cotton", "Silk"];
  const colors = [
    "",
    "Blue",
    "Red",
    "White",
    "Green",
    "Pink",
    "Yellow",
    "Peach",
    "Black",
  ];

  const change = (k, v) => setFilters((prev) => ({ ...prev, [k]: v }));

  return (
    <div className="flex flex-wrap justify-center gap-4 mb-6">
      <select
        className="p-2 rounded border-2 border-pink-400"
        value={filters.type}
        onChange={(e) => change("type", e.target.value)}
      >
        {types.map((t) => (
          <option key={t} value={t}>
            {t === "" ? "All Types" : t}
          </option>
        ))}
      </select>

      <select
        className="p-2 rounded border-2 border-pink-400"
        value={filters.brand}
        onChange={(e) => change("brand", e.target.value)}
      >
        {brands.map((b) => (
          <option key={b} value={b}>
            {b === "" ? "All Brands" : b}
          </option>
        ))}
      </select>

      <select
        className="p-2 rounded border-2 border-pink-400"
        value={filters.fabric}
        onChange={(e) => change("fabric", e.target.value)}
      >
        {fabrics.map((f) => (
          <option key={f} value={f}>
            {f === "" ? "All Fabrics" : f}
          </option>
        ))}
      </select>

      <select
        className="p-2 rounded border-2 border-pink-400"
        value={filters.color}
        onChange={(e) => change("color", e.target.value)}
      >
        {colors.map((c) => (
          <option key={c} value={c}>
            {c === "" ? "All Colors" : c}
          </option>
        ))}
      </select>

      <input
        className="p-2 rounded border-2 border-pink-400"
        placeholder="Max price"
        value={filters.maxPrice}
        onChange={(e) => change("maxPrice", e.target.value)}
      />
    </div>
  );
};

export default FilterBar;
