import { CATEGORY_NAMES } from '../constants.js';

export default function SearchFilter({ searchText, onSearchChange, category, onCategoryChange }) {
  return (
    <div className="card filters">
      <input
        type="search"
        placeholder="Search by title..."
        value={searchText}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search resources by title"
      />
      <select value={category} onChange={(e) => onCategoryChange(e.target.value)} aria-label="Filter by category">
        <option value="">All categories</option>
        {CATEGORY_NAMES.map((name) => (
          <option key={name} value={name}>{name}</option>
        ))}
      </select>
    </div>
  );
}
