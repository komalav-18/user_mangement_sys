function Button({ selectedCategory, setSelectedCategory, products }) {
  const categories = [
    "All",
    "Dairy",
    "Plant Produce",
    "Meat",
    "Snacks",
    "Junk",
  ];
  function getCount(category) {
    if (category === "All") {
      return products.length;
    }
    return products.filter((product) => product.type === category).length;
  }
  const displayedCount = getCount(selectedCategory);
  return (
    <>
      <h1>Mark's Fridge</h1>
      <p>
        Showing {selectedCategory === "All" ? "all items" : selectedCategory}
        {" - "}
        {displayedCount} products in fridge
      </p>
      <div className="categories">
        {categories.map((category) => (
          <button
            key={category}
            className={selectedCategory === category ? "active" : ""}
            onClick={() => setSelectedCategory(category)}
          >
            {category} ({getCount(category)})
          </button>
        ))}
      </div>
    </>
  );
}
export default Button;
