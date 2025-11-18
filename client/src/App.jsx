import { useState } from 'react';
import './App.css';

const API = import.meta.env.VITE_API;

function App() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const onSubmitSentence = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);

    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sentence: input })
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
        return;
      }

      setResult(data);

    } catch (err) {
      console.error("Error:", err);
      setError("Network error");
    }

    setInput('');
  };

  return (
    <div className="app">
      <nav className="navbar">
        <h1>Echor Tech Assessment</h1>
        <p>Converting a sentence into an Object</p>
      </nav>

      <main className="main">
        <section className="form-section">
          <form onSubmit={onSubmitSentence} className="sentence-form">
            <input
              type="text"
              value={input}
              placeholder="Enter a sentence..."
              onChange={(e) => setInput(e.target.value)}
              className="input-field"
            />
            <button type="submit" className="submit-btn">Submit</button>
          </form>
        </section>
        {error && <p className="error-msg">{error}</p>}

        {result && (
          <section className="result-section">
            <h2>Result</h2>
            <p><strong>Word Count:</strong> {result.word_count}</p>
            <p><strong>Unique Words:</strong></p>
            <pre>{JSON.stringify(result.unique_words, null, 2)}</pre>
            <p><strong>Reversed Sentence:</strong> {result.reversed_sentence}</p>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
