import React, { useState } from "react";
import Nav from "./nav";
import News from "./components/News";
import "./App.css";

function App() {
  const [searchText, setSearchText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = () => {
    setSearchQuery(searchText.trim());
  };

  return (
    <div className="app-container" id="top">
      <Nav
        searchText={searchText}
        onSearchTextChange={setSearchText}
        onSearchSubmit={handleSearchSubmit}
      />
      <h1>Top Headlines</h1>
      <News searchQuery={searchQuery} />
    </div>
  );
}

export default App;
