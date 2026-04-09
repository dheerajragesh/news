import React, { useEffect, useState } from "react";
import axios from "axios";
import NewsList from "../components/NewsList";

const Categories = () => {
  const [news, setNews] = useState([]);
  const [category, setCategory] = useState("technology");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_KEY = "ffc8dd3b316bb953016631f4222c2fe5";

  const categories = [
    "technology",
    "business",
    "sports",
    "health",
    "entertainment",
    "science",
  ];

  useEffect(() => {
    setLoading(true);
    setError(null);

    axios
      .get(
        `https://gnews.io/api/v4/top-headlines?category=${category}&lang=en&token=${API_KEY}`
      )
      .then((response) => {
        setNews(response.data.articles);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch news. Check API key or activation.");
        setLoading(false);
      });
  }, [category]);

  return (
    <div className="container my-4">
      {/* Page Title */}
      <h1 className="mb-4 text-center text-md-start">Categories</h1>

      {/* Category Selector */}
      <div className="d-flex justify-content-center justify-content-md-start mb-4">
        <label htmlFor="category-select" className="me-2 fw-bold">
          Category:
        </label>
        <select
          id="category-select"
          className="form-select w-auto"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {/* Loading / Error */}
      {loading && (
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}
      {error && <div className="alert alert-danger">{error}</div>}

      {/* News List */}
      {!loading && !error && <NewsList news={news} />}
    </div>
  );
};

export default Categories;