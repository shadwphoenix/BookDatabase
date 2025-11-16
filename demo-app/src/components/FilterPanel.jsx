export default function FilterPanel({ filters, setFilters }) {
  const update = (name, value) =>
    setFilters((prev) => ({ ...prev, [name]: value }));

  return (
    <div className="filter-panel">
      <label>
        Availability:
        <select
          value={filters.status}
          onChange={(e) => update("status", e.target.value)}
        >
          <option value="">All</option>
          <option value="Available">Available</option>
          <option value="Checked-Out">Checked-Out</option>
        </select>
      </label>

      <label>
        Format:
        <select
          value={filters.format}
          onChange={(e) => update("format", e.target.value)}
        >
          <option value="">All</option>
          <option value="Book">Book</option>
          <option value="DVD">DVD</option>
          <option value="E-Book">E-Book</option>
        </select>
      </label>
    </div>
  );
}
