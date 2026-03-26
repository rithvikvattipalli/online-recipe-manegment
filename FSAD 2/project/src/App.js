import React, { useState } from "react";
import "./App.css";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [form, setForm] = useState({
    name: "",
    ingredients: "",
    category: "",
    time: ""
  });

  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const recipesPerPage = 4;

  // Handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add recipe
  const addRecipe = () => {
    if (!form.name) return;

    setRecipes([...recipes, { ...form, id: Date.now() }]);
    setForm({ name: "", ingredients: "", category: "", time: "" });
  };

  // Delete
  const deleteRecipe = (id) => {
    if (window.confirm("Delete this recipe?")) {
      setRecipes(recipes.filter((r) => r.id !== id));
    }
  };

  // Sort
  const sortByTime = () => {
    const sorted = [...recipes].sort((a, b) => a.time - b.time);
    setRecipes(sorted);
  };

  // Filter + Search (FIXED)
  const filteredRecipes = recipes
    .filter((r) =>
      r.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((r) =>
      filterCategory
        ? r.category.trim().toLowerCase() === filterCategory.toLowerCase()
        : true
    );

  // Pagination
  const indexOfLast = currentPage * recipesPerPage;
  const indexOfFirst = indexOfLast - recipesPerPage;
  const currentRecipes = filteredRecipes.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredRecipes.length / recipesPerPage);

  // Analytics
  const categoryCount = recipes.reduce((acc, r) => {
    if (!r.category) return acc;
    const cat = r.category.trim();
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="container">
      <h1 className="title">🍽 Recipe Manager</h1>

      {/* FORM */}
      <div className="form">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Recipe Name"
        />

        <input
          name="ingredients"
          value={form.ingredients}
          onChange={handleChange}
          placeholder="Ingredients"
        />

        {/* CATEGORY DROPDOWN (FIXED) */}
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
        >
          <option value="">Select Category</option>
          <option value="Veg">Veg</option>
          <option value="Non-Veg">Non-Veg</option>
        </select>

        <input
          name="time"
          value={form.time}
          onChange={handleChange}
          placeholder="Time (mins)"
        />

        <button onClick={addRecipe}>Add</button>
      </div>

      {/* SEARCH + FILTER + SORT */}
      <div className="controls">
        <input
          placeholder="🔍 Search..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setFilterCategory(e.target.value)}>
          <option value="">All</option>
          <option value="Veg">Veg</option>
          <option value="Non-Veg">Non-Veg</option>
        </select>

        <button onClick={sortByTime}>Sort by Time</button>
      </div>

      {/* ANALYTICS */}
      <div className="analytics">
        <h3>📊 Analytics</h3>
        {Object.keys(categoryCount).length === 0 ? (
          <p>No data</p>
        ) : (
          Object.entries(categoryCount).map(([cat, count]) => (
            <p key={cat}>
              {cat} : {count} recipes
            </p>
          ))
        )}
      </div>

      {/* GRID */}
      <div className="grid">
        {currentRecipes.map((r) => (
          <div className="card" key={r.id}>
            <h3>{r.name}</h3>
            <p>📝 {r.ingredients}</p>
            <p>📂 {r.category}</p>
            <p>⏱ {r.time} mins</p>

            <button onClick={() => deleteRecipe(r.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>

      {/* PAGINATION */}
      <div className="pagination">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Prev
        </button>

        <span style={{ margin: "10px" }}>
          Page {currentPage} / {totalPages || 1}
        </span>

        <button
          disabled={currentPage === totalPages || totalPages === 0}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;