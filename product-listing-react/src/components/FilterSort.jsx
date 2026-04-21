function FilterSort({ setCategory, setSort }) {
  return (
    <div className="flex gap-4">
      <select
        onChange={(e) => setCategory(e.target.value)}
        className="p-2 border rounded-lg"
      >
        <option value="All">All</option>
        <option value="Electronics">Electronics</option>
        <option value="Clothing">Clothing</option>
        <option value="Accessories">Accessorices</option>
        <option value="Footwear">Footwear</option>
     </select>

      <select
        onChange={(e) => setSort(e.target.value)}
        className="p-2 border rounded-lg"
      >
        <option value="">Sort By</option>
        <option value="price">Price</option>
        <option value="name">Name</option>
     </select>
    </div>
  );
}

export default FilterSort;