function SearchBar({ setSearch }) {
  return (
    <input
      type="text"
      placeholder="🔍 Search products..."
      onChange={(e) => setSearch(e.target.value)}
      className="w-full md:w-1/3 p-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
    />
  );
}

export default SearchBar;