
import { useState } from "react";
import "./App.css";

function App() {
  const [originalUrl, setOriginalUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const createShortUrl = async () => {
    if (!originalUrl) return alert("Enter a URL first!");

    try {
      setLoading(true);
      const API_URL = import.meta.env.VITE_API_URL;
      const response = await fetch(`${API_URL}/api/shorten`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ originalUrl })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      setShortUrl(data.shortUrl);
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const copyUrl = () => {
    navigator.clipboard.writeText(shortUrl);
    alert("URL copied!");
  };

  return (
    <div className="app">
      <nav className="navbar">
        <h2>sniply<span>.</span></h2>
        <p>SHORTEN YOUR LINKS</p>
      </nav>

      <main className="hero">
        <div className="badge">✦ YOUR LINK, SIMPLIFIED</div>

        <h1>
          Long links.
          <br />
          <span>Short stories.</span>
        </h1>

        <p className="subtitle">
          Turn your long, messy URLs into clean and shareable links.
        </p>

        <div className="url-box">
          <input
            type="url"
            placeholder="Paste your long URL here..."
            value={originalUrl}
            onChange={(e) => setOriginalUrl(e.target.value)}
          />

          <button onClick={createShortUrl} disabled={loading}>
            {loading ? "Creating..." : "Shorten ↗"}
          </button>
        </div>

        {/* {shortUrl && ( */}
          <div className="result">
            <div>
              <small>YOUR SHORTENED LINK</small>
              <a href={shortUrl} target="_blank" rel="noreferrer">
                {shortUrl}
              </a>
            </div>

            <button onClick={copyUrl}>Copy ↗</button>
          </div>
        {/* )} */}

        <div className="features">
          <div>✦ Fast & Simple</div>
          <div>✦ Clean URLs</div>
          <div>✦ Easy Sharing</div>
        </div>
      </main>

      <footer>
        <p>© 2026 SNIPLY — MAKE EVERY LINK COUNT.</p>
      </footer>
    </div>
  );
}

export default App;
