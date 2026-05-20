import { Camera, FlaskConical, Mic, Search, Plus } from "lucide-react";
import { useState } from "react";

const languages = [
  "हिन्दी",
  "বাংলা",
  "తెలుగు",
  "मराठी",
  "தமிழ்",
  "ગુજરાતી",
  "ಕನ್ನಡ",
  "മലയാളം",
  "ਪੰਜਾਬੀ"
];

function App() {
  const [query, setQuery] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!query.trim()) return;

    try {
      await fetch(`/api/search?q=${encodeURIComponent(query.trim())}`);
    } catch {
      // Keep the clone feeling like Google's homepage even if the API is offline.
    }
  };

  return (
    <div className="page-shell">
      <header className="topbar" aria-label="Primary navigation">
        <nav className="nav-left">
          <a href="#">About</a>
          <a href="#">Store</a>
        </nav>

        <nav className="nav-right">
          <a href="#">Gmail</a>
          <a href="#">Images</a>
          <button className="icon-button" aria-label="Google Labs">
            <FlaskConical size={25} strokeWidth={2.7} />
          </button>
          <button className="apps-button" aria-label="Google apps">
            {Array.from({ length: 9 }).map((_, index) => (
              <span key={index} />
            ))}
          </button>
          <button className="avatar" aria-label="Account">
            A
          </button>
        </nav>
      </header>

      <main className="main-content">
        <h1 className="logo" aria-label="Google">
          <span className="blue">G</span>
          <span className="red">o</span>
          <span className="yellow">o</span>
          <span className="blue">g</span>
          <span className="green">l</span>
          <span className="red">e</span>
        </h1>

        <div className="search-interface">
          <form className="search-box" onSubmit={handleSubmit}>
            <button className="plus-button" type="button" aria-label="Add search option">
              <Plus size={22} strokeWidth={2.6} />
            </button>

            <label className="visually-hidden" htmlFor="search-input">
              Search
            </label>
            <input
              id="search-input"
              type="search"
              autoComplete="off"
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />

            <div className="search-tools">
              <button type="button" className="tool-button" aria-label="Search by voice">
                <Mic size={20} strokeWidth={2.6} />
              </button>
              <button type="button" className="tool-button" aria-label="Search by image">
                <Camera size={21} strokeWidth={2.5} />
              </button>
              <button type="button" className="ai-button" aria-label="AI Mode">
                <Search size={20} strokeWidth={2.4} />
                <span>AI Mode</span>
              </button>
            </div>
          </form>

          <div className="action-row">
            <button type="submit" onClick={handleSubmit}>
              Google Search
            </button>
            <button type="button">I'm Feeling Lucky</button>
          </div>
        </div>

        <a className="gemini-link" href="#">
          A new era for Search with Gemini 3.5 Flash
        </a>

        <p className="languages">
          Google offered in:
          {languages.map((language) => (
            <a href="#" key={language}>
              {language}
            </a>
          ))}
        </p>
      </main>

      <footer className="footer">
        <div className="country">India</div>
        <div className="footer-links">
          <nav aria-label="Business links">
            <a href="#">Advertising</a>
            <a href="#">Business</a>
            <a href="#">How Search works</a>
          </nav>
          <nav aria-label="Legal links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Settings</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}

export default App;
