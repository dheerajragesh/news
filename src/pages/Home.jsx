import React, { useEffect, useState } from "react";
import axios from "axios";
import NewsList from "../components/NewsList";

const Home = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_KEY = "ffc8dd3b316bb953016631f4222c2fe5";

  useEffect(() => {
    setLoading(true);
    setError(null);

    axios
      .get(
        `https://gnews.io/api/v4/top-headlines?category=general&lang=en&token=${API_KEY}`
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
  }, []);

  return (
    <div className="container my-4">
      {/* Page Title */}
      <h1 className="mb-4 text-center text-md-start"> General News</h1>

      {/* Loading */}
      {loading && (
        <div className="text-center my-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}

      {/* Error */}
      {error && <div className="alert alert-danger">{error}</div>}

      {/* News List */}
      {!loading && !error && <NewsList news={news} />}
    </div>
  );
};

export default Home;