import React from "react";
import "../styles/components/search-bar.css";

export default function SearchBar({ search, setSearch }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        className="search-bar__input"
        placeholder="Buscar libro por título..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}
