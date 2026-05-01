import { Search } from 'lucide-react';

function SearchForm({ query, setQuery, onSubmit }) {
  return (
    <form className="search-form" onSubmit={onSubmit}>
      <Search size={20} />
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Наприклад: Warsaw, London, Kyiv"
        aria-label="Назва міста"
      />
      <button type="submit">Знайти</button>
    </form>
  );
}

export default SearchForm;
