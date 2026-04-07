import './App.css';
import axios from 'axios';
import { useEffect, useState } from 'react';

function App() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_KEY = "1a41a8cedb9cb5976c2830d80595b371";

  useEffect(() => {
    axios.get(`https://api.currentsapi.services/v1/latest-news?apiKey=${API_KEY}`)
      .then(response => {
        console.log(response.data);
        setNews(response.data.news); // 👈 IMPORTANT (QNews uses "news")
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="App">
      <h1>Latest News</h1>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      <div className="cards-container">
        {news.map((item, index) => (
          <div className="card" key={index}>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <a href={item.url} target="_blank" rel="noreferrer">
              Read more
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;