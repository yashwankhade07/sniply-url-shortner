import { useState } from "react";
// npm install lucide-react
import { ArrowRight, Check, Copy, Link } from "lucide-react";

const SAMPLE_SHORT_URL = "https://snip.example/a7k2";

// Demo only: returns a made-up link. Replace with your backend call:
//
// const res = await fetch("/api/shorten", {
//   method: "POST",
//   headers: { "Content-Type": "application/json" },
//   body: JSON.stringify({ url }),
// });
// if (!res.ok) throw new Error("Request failed");
// return (await res.json()).shortUrl;
//
// Once it is real, also change the "Example" label below.
async function shortenUrl(url) {
  return `https://snip.example/${Math.random().toString(36).slice(2, 6)}`;
}

export default function App() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState(SAMPLE_SHORT_URL);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    let parsed;
    try {
      parsed = new URL(url.trim());
    } catch {
      parsed = null;
    }
    if (!parsed || !["http:", "https:"].includes(parsed.protocol)) {
      setError("Enter a full URL, starting with http:// or https://");
      return;
    }
    setError("");
    setCopied(false);
    setLoading(true);
    try {
      setShortUrl(await shortenUrl(parsed.href));
    } catch {
      setError("Couldn't shorten that link. Try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Couldn't copy. Select the link and copy it manually.");
    }
  }

  return (
    <main className="hero">
      <style>{css}</style>

      <div className="hero-inner">
        <section className="intro">
          <p className="pill">
            <span className="pill-dot" />
            THE URL SHORTENER
          </p>
          <h1>
            Long links.
            <span>Short story.</span>
          </h1>
          <p className="lead">
            Turn unwieldy URLs into clean, shareable links.
            <br />
            Just paste, shorten, and copy.
          </p>
          <p className="note">
            <span className="check">
              <Check size={13} />
            </span>
            No account needed
          </p>
        </section>

        <div className="form-wrap">
          <div className="dots" aria-hidden="true" />
          <form className="card" onSubmit={handleSubmit} noValidate>
            <header className="card-header">
              <div>
                <h2>Shorten a link</h2>
                <p>Paste the full URL to get a shorter one.</p>
              </div>
              <span className="badge">
                <Link size={23} />
              </span>
            </header>

            <div className="group">
              <label htmlFor="long-url">Enter URL</label>
              <div className="field">
                <Link size={18} />
                <input
                  id="long-url"
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://example.com/guides/getting-started"
                />
              </div>
              {error && <p className="error" role="alert">{error}</p>}
            </div>

            <button className="submit" type="submit" disabled={loading}>
              {loading ? "Shortening…" : "Short URL"}
              <ArrowRight size={18} />
            </button>

            <hr />

            <div className="group">
              <div className="result-labels">
                <span>Your short URL</span>
                <small>EXAMPLE</small>
              </div>
              <div className="result">
                <output>{shortUrl}</output>
                <button className="copy" type="button" onClick={handleCopy}>
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500&family=Inter:wght@400;600;700&display=swap");

* { box-sizing: border-box; margin: 0; padding: 0; }
body { background: #f8f8f1; color: #181b13; font-family: Inter, system-ui, sans-serif; }
#root { width: 100%; max-width: none; margin: 0; padding: 0; text-align: left; }

.hero { min-height: 558px; display: flex; align-items: center; overflow: hidden; }
.hero-inner {
  width: 100%; max-width: 1440px; margin: 0 auto; padding: 68px 88px;
  display: flex; align-items: center; justify-content: space-between; gap: 48px;
}

.intro { display: flex; flex-direction: column; align-items: flex-start; gap: 24px; }
.pill {
  display: flex; align-items: center; gap: 9px; padding: 7px 12px;
  background: #f5f6ee; border: 1px solid #d6d9c8; border-radius: 20px;
  color: #515649; font: 500 12px/16px "IBM Plex Mono", monospace; letter-spacing: 1.05px;
}
.pill-dot { width: 7px; height: 7px; border-radius: 50%; background: #6b7a32; }
h1 {
  display: flex; flex-direction: column; align-items: flex-start;
  font-size: 96px; line-height: 100px; letter-spacing: -6.6px; white-space: nowrap;
}
h1 span { background: #d7fa5a; border-radius: 8px; padding: 2px 17px 8px 9px; }
.lead { color: #515649; font-size: 20px; line-height: 30px; letter-spacing: -0.2px; }
.note { display: flex; align-items: center; gap: 9px; color: #515649; font-size: 14px; font-weight: 600; }
.check { display: grid; place-items: center; width: 23px; height: 23px; border-radius: 12px; background: #e8ead9; }

.form-wrap { position: relative; width: 100%; max-width: 528px; flex-shrink: 1; }
.dots {
  position: absolute; top: -27px; left: -24px; width: 584px; height: 476px;
  background-image: radial-gradient(circle, #c3c8ae 1px, transparent 1.5px);
  background-size: 20px 20px; background-position: 2px 3px;
  -webkit-mask-image: linear-gradient(to right, transparent, #000 40%);
  mask-image: linear-gradient(to right, transparent, #000 40%);
}
.card {
  position: relative; display: flex; flex-direction: column; gap: 21px; padding: 30px;
  background: #fff; border: 1px solid #cfd3bf; border-radius: 24px;
  box-shadow: 0 2px 5px #282e1814, 0 14px 32px #282e181c;
}
.card-header { display: flex; justify-content: space-between; align-items: center; gap: 16px; }
h2 { font-size: 28px; line-height: 36px; letter-spacing: -0.95px; }
.card-header p { margin-top: 3px; color: #515649; font-size: 14px; line-height: 20px; }
.badge {
  display: grid; place-items: center; flex-shrink: 0; width: 48px; height: 48px;
  background: #f5f6ee; border: 1px solid #d6d9c8; border-radius: 13px;
}

.group { display: flex; flex-direction: column; gap: 8px; }
label, .result-labels span { font-size: 14px; font-weight: 600; line-height: 20px; }
.field {
  display: flex; align-items: center; gap: 11px; height: 54px; padding: 0 14px;
  background: #f5f6ee; border: 1px solid #d6d9c8; border-radius: 11px; color: #515649;
}
.field svg { flex-shrink: 0; }
.field:focus-within { border-color: #6b7a32; box-shadow: 0 0 0 3px #d7fa5a80; }
.field input {
  flex: 1; min-width: 0; border: 0; outline: 0; background: transparent;
  color: #181b13; font: 500 14px/20px "IBM Plex Mono", monospace;
}
.field input::placeholder { color: #515649; }
.error { color: #a32d1a; font-size: 13px; }

button { font-family: inherit; color: #181b13; cursor: pointer; }
button:focus-visible { outline: 2px solid #3f541f; outline-offset: 2px; }
.submit {
  display: flex; justify-content: center; align-items: center; gap: 10px; height: 52px;
  background: #d7fa5a; border: 0; border-radius: 11px; font-size: 15px; font-weight: 700;
}
.submit:hover { background: #cdf247; }
.submit:disabled { opacity: 0.6; cursor: wait; }
hr { border: 0; height: 1px; background: #d6d9c8; }

.result-labels { display: flex; justify-content: space-between; align-items: center; }
.result-labels small { color: #3f541f; font: 500 12px/16px "IBM Plex Mono", monospace; letter-spacing: 1.05px; }
.result {
  display: flex; justify-content: space-between; align-items: center; gap: 12px;
  height: 54px; padding: 0 8px 0 15px;
  background: #f2f8de; border: 1px solid #d7e2bb; border-radius: 11px;
}
.result output {
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  color: #3f541f; font: 500 14px/21px "IBM Plex Mono", monospace;
}
.copy {
  display: flex; justify-content: center; align-items: center; gap: 7px;
  flex-shrink: 0; width: 88px; height: 36px;
  background: #fff; border: 1px solid #d7e2bb; border-radius: 8px;
  font-size: 13px; font-weight: 600;
}

@media (max-width: 1150px) {
  .hero-inner { flex-direction: column; padding: 48px 24px; }
}
@media (max-width: 600px) {
  h1 { font-size: 13.5vw; line-height: 1.05; letter-spacing: -0.065em; }
  .lead { font-size: 17px; line-height: 27px; }
  .card { padding: 20px; }
}
`;
