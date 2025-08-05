
import React from 'react';
import './App.css';

const ebooks = [
  {
    title: "Atomic Habits",
    author: "James Clear",
    description: "A practical guide to building better habits in life and work.",
    category: "Self-Improvement",
    link: "https://www.amazon.com/dp/B07D23CFGR?tag=yourtag",
  },
  {
    title: "The Lean Startup",
    author: "Eric Ries",
    description: "How today’s entrepreneurs use continuous innovation.",
    category: "Business",
    link: "https://www.amazon.com/dp/B004J4XGN6?tag=yourtag",
  }
];

function App() {
  return (
    <div className="App">
      <h1>SAMMART EBOOKS</h1>
      <div className="grid">
        {ebooks.map((book, idx) => (
          <div className="card" key={idx}>
            <h2>{book.title}</h2>
            <p><strong>Author:</strong> {book.author}</p>
            <p>{book.description}</p>
            <a href={book.link} target="_blank" rel="noopener noreferrer">Buy on Amazon</a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
