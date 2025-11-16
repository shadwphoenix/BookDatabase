import { useState } from "react";
import SearchBar from "../components/SearchBar";
import FilterPanel from "../components/FilterPanel";
import BookCard from "../components/BookCard";
import sampleBooks from "../data/sampleBooks";

export default function CatalogPage() {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState({ status: "", format: "" });

  const filtered = sampleBooks.filter((b) => {
    const matchesQuery =
      b.title.toLowerCase().includes(query.toLowerCase()) ||
      b.author.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = !filters.status || b.status === filters.status;
    const matchesFormat = !filters.format || b.format === filters.format;
    return matchesQuery && matchesStatus && matchesFormat;
  });

  return (
    <div className="catalog-page">
      <SearchBar query={query} setQuery={setQuery} />
      <FilterPanel filters={filters} setFilters={setFilters} />
      <div className="book-list">
        {filtered.length ? (
          filtered.map((b) => <BookCard key={b.id} book={b} />)
        ) : (
          <p>No results found.</p>
        )}
      </div>
    </div>
  );
}
