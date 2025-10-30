import React from "react";
import type { Category } from "../types";

interface FiltersProps {
  categories: Category[];
  selectedCategoryId: string;
  onCategoryChange: (id: string) => void;
  showArchived: boolean;
  onToggleShowArchived: () => void;
}

const Filters: React.FC<FiltersProps> = ({
  categories,
  selectedCategoryId,
  onCategoryChange,
  showArchived,
  onToggleShowArchived,
}) => {
  return (
    <div className="filters">
      <label htmlFor="category-filter">Filter by Category:</label>
      <select
        id="category-filter"
        value={selectedCategoryId}
        onChange={(e) => onCategoryChange(e.target.value)}
      >
        <option value="">All</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>
      <button className="btn-toggle" onClick={onToggleShowArchived}>
        {showArchived ? "Show Active" : "Show Archived"}
      </button>
    </div>
  );
};

export default Filters;
