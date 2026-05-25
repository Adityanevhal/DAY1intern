import React from "react";

const Nav = ({ searchText, onSearchTextChange, onSearchSubmit }) => {
  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      onSearchSubmit();
    }
  };

  return (
    <nav className="site-nav">
      <div className="nav-top">
        <div className="nav-brand">
          <span className="nav-logo">NewsCo</span>
          <span className="nav-tagline">Live headlines with infinite scrolling</span>
        </div>
        <div className="nav-links">
          <a href="#top">Home</a>
          <a href="#categories">Categories</a>
          <a href="https://newsapi.org/" target="_blank" rel="noopener noreferrer">
            NewsAPI
          </a>
        </div>
      </div>

      <div className="nav-bottom">
        <div className="search_bar">
          <span className="material-symbols-outlined search_icon" onClick={onSearchSubmit}>
            search
          </span>
          <input
            className="search_input"
            value={searchText}
            onChange={(event) => onSearchTextChange(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search for news, topics, or sources"
          />
        </div>
      </div>
    </nav>
  );
};

export default Nav;
