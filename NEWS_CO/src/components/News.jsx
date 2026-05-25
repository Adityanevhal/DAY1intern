import React, { useEffect, useState } from "react";
import axios from "axios";

const categories = [
  "general",
  "business",
  "technology",
  "sports",
  "health",
  "science",
  "entertainment",
];

const News = ({ searchQuery }) => {
  const [articles, setArticles] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState("general");
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    setArticles([]);
    setPage(1);
    setHasMore(true);
    setError(null);
  }, [category, searchQuery]);

  useEffect(() => {
    const fetchNews = async () => {
      if (!hasMore && page > 1) {
        return;
      }

      if (page === 1) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }
      setError(null);

      try {
        const apiKey = import.meta.env.VITE_NEWS_API_KEY;

        if (!apiKey) {
          throw new Error("Missing API key. Add VITE_NEWS_API_KEY to NEWS_CO/.env.");
        }

        const normalizedSearch = searchQuery?.trim();
        const searchTerm = normalizedSearch
          ? normalizedSearch
          : category === "general"
          ? "india"
          : `${category} india`;
        const pageSize = 12;

        const res = await axios.get(
          `https://newsapi.org/v2/everything?q=${encodeURIComponent(
            searchTerm
          )}&language=en&pageSize=${pageSize}&page=${page}&sortBy=publishedAt&apiKey=${apiKey}`
        );

        if (res.data?.status !== "ok") {
          throw new Error(res.data?.message || "Unable to load news.");
        }

        const fetchedArticles = res.data.articles || [];
        setArticles((prev) => (page === 1 ? fetchedArticles : [...prev, ...fetchedArticles]));
        setHasMore(fetchedArticles.length === pageSize);
      } catch (err) {
        setError(err?.message || "Failed to load news.");
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    };

    fetchNews();
  }, [category, page]);

  useEffect(() => {
    const handleScroll = () => {
      if (loadingMore || loading || !hasMore || error) return;

      const scrollPosition = window.innerHeight + window.scrollY;
      const threshold = document.documentElement.scrollHeight - 320;
      if (scrollPosition >= threshold) {
        setPage((prev) => prev + 1);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading, loadingMore, hasMore, error]);

  const handleCategory = (newCategory) => {
    if (newCategory === category) return;
    setCategory(newCategory);
  };

  return (
    <>
      <div className="category-bar" id="categories">
        {categories.map((item) => (
          <button
            key={item}
            className={item === category ? "active" : ""}
            onClick={() => handleCategory(item)}
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </button>
        ))}
      </div>

      {loading && page === 1 ? (
        <div className="news-container">
          <p>Loading news...</p>
        </div>
      ) : error ? (
        <div className="news-container">
          <p>Error: {error}</p>
        </div>
      ) : !articles.length ? (
        <div className="news-container">
          <p>No headlines available. Check your API key or try again later.</p>
        </div>
      ) : (
        <>
          <div className="news-container">
            {articles.map((article, index) => (
              <div key={index} className="news-card">
                {article.urlToImage ? (
                  <img src={article.urlToImage} alt={article.title} />
                ) : (
                  <div className="news-card-placeholder">No image available</div>
                )}
                <div className="news-content">
                  <h3>{article.title}</h3>
                  <p>{article.description || "No description available."}</p>
                  <a href={article.url} target="_blank" rel="noopener noreferrer">
                    Read More
                  </a>
                </div>
              </div>
            ))}
          </div>

          {loadingMore && <div className="loader">Loading more articles...</div>}
          {!hasMore && articles.length > 0 && (
            <div className="end-message">No more articles available.</div>
          )}
        </>
      )}
    </>
  );
};

export default News;
