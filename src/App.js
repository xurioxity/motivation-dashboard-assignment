import React, { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(false);
  const [likedQuotes, setLikedQuotes] = useState([]);

  const fetchQuote = () => {
    setLoading(true);

    fetch("https://dummyjson.com/quotes/random")
      .then((response) => response.json())
      .then((data) => {
        setQuote(data.quote);
        setAuthor(data.author);
        setLoading(false);
      })
      .catch((error) => {
        console.log("Error:", error);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  const likeQuote = () => {
    const newQuote = { quote, author };
    setLikedQuotes([...likedQuotes, newQuote]);
  };

  return (
    <div className="container">

      <h1>Daily Motivation Dashboard</h1>

      {loading ? (
        <p>Loading quote...</p>
      ) : (
        <div className="quoteBox">
          <p className="quote">"{quote}"</p>
          <p className="author">- {author}</p>
        </div>
      )}

      <button onClick={fetchQuote}>New Quote</button>
      <button onClick={likeQuote}>Like</button>

      <h3>Total Liked Quotes: {likedQuotes.length}</h3>

      <h2>Liked Quotes</h2>

      {likedQuotes.map((item, index) => (
        <p key={index}>
          "{item.quote}" - {item.author}
        </p>
      ))}

    </div>
  );
}

export default App;