import React, { useState } from 'react';
import { Copy, Check, ExternalLink } from 'lucide-react';
import '../styles/meme.css';

const CA = "0xComingSoon";
const BUY_LINK = "https://app.uniswap.org/swap?inputCurrency=ETH&outputCurrency=0xcomingsoon";
const X_LINK = "https://x.com/1memeEth";
const CHART_EMBED = "https://dexscreener.com/ethereum/0xComingSoon?embed=1&loadChartSettings=0&chartLeftToolbar=0&chartTheme=dark&theme=dark&chartStyle=1&chartType=usd&interval=15";
const LEFT_CHARACTERS = "https://customer-assets.emergentagent.com/job_memelife-change/artifacts/pv7ye2gs_Capture%20d%E2%80%99%C3%A9cran%202026-01-03%20213141-Photoroom.png";
const RIGHT_CHARACTERS = "https://customer-assets.emergentagent.com/job_memelife-change/artifacts/i7vqya1l_Capture%20d%E2%80%99%C3%A9cran%202026-01-03%20213737-Photoroom.png";

const MemeHome = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyCA = async () => {
    try {
      await navigator.clipboard.writeText(CA);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="meme-container">
      {/* Background Split */}
      <div className="background-split">
        <div className="green-side">
          <div className="halftone-overlay"></div>
        </div>
        <div className="white-side">
          <div className="comic-lines"></div>
        </div>
        <div className="diagonal-line"></div>
      </div>

      {/* Left Side Meme Characters */}
      <div className="left-characters">
        <img src={LEFT_CHARACTERS} alt="" className="character-strip" />
        <img src={LEFT_CHARACTERS} alt="" className="character-strip" />
        <img src={LEFT_CHARACTERS} alt="" className="character-strip" />
      </div>

      {/* Right Side Meme Characters */}
      <div className="right-characters">
        <img src={RIGHT_CHARACTERS} alt="" className="character-strip" />
        <img src={RIGHT_CHARACTERS} alt="" className="character-strip" />
        <img src={RIGHT_CHARACTERS} alt="" className="character-strip" />
      </div>

      {/* Header */}
      <header className="meme-header">
        <div className="header-content">
          <div className="header-logo">
            <span className="header-one">1</span>
            <span className="header-text">$MEME</span>
          </div>
          <nav className="header-nav">
            <a 
              href={X_LINK} 
              target="_blank" 
              rel="noopener noreferrer"
              className="nav-link"
            >
              <svg viewBox="0 0 24 24" className="nav-icon" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a 
              href={BUY_LINK} 
              target="_blank" 
              rel="noopener noreferrer"
              className="header-buy-btn"
            >
              BUY $MEME
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-text">
            <h1 className="main-title">
              <span className="title-one">1</span> MEME CAN CHANGE YOUR LIFE
            </h1>
            <p className="ticker">$MEME</p>
          </div>

          {/* Action Buttons */}
          <div className="action-buttons">
            <a 
              href={BUY_LINK} 
              target="_blank" 
              rel="noopener noreferrer"
              className="buy-button"
            >
              <span className="button-text">BUY NOW</span>
              <ExternalLink size={20} />
            </a>
            
            <a 
              href={X_LINK} 
              target="_blank" 
              rel="noopener noreferrer"
              className="x-button"
            >
              <svg viewBox="0 0 24 24" className="x-icon" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              <span className="button-text">JOIN US</span>
            </a>
          </div>

          {/* CA Section */}
          <div className="ca-section">
            <div className="ca-label">CONTRACT ADDRESS</div>
            <div className="ca-box" onClick={handleCopyCA}>
              <span className="ca-text">{CA}</span>
              <button className="copy-button">
                {copied ? (
                  <>
                    <Check size={18} />
                    <span>COPIED!</span>
                  </>
                ) : (
                  <>
                    <Copy size={18} />
                    <span>COPY</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Chart Section */}
        <section className="chart-section">
          <div className="chart-container">
            <iframe
              src={CHART_EMBED}
              title="DEX Chart"
              className="chart-iframe"
              frameBorder="0"
              allowFullScreen
            />
          </div>
        </section>

        {/* Footer */}
        <footer className="meme-footer">
          <div className="footer-content">
            <div className="footer-logo">
              <span className="footer-one">1</span>
              <span className="footer-text">MEME</span>
            </div>
            <p className="disclaimer">
              $MEME is a meme coin with no intrinsic value. Trade at your own risk.
            </p>
            <div className="footer-links">
              <a href={BUY_LINK} target="_blank" rel="noopener noreferrer">Buy</a>
              <span className="separator">|</span>
              <a href={X_LINK} target="_blank" rel="noopener noreferrer">Twitter/X</a>
            </div>
          </div>
        </footer>
      </main>

      {/* Floating Decorations */}
      <div className="floating-elements">
        <div className="float-dot dot-1"></div>
        <div className="float-dot dot-2"></div>
        <div className="float-dot dot-3"></div>
        <div className="float-dot dot-4"></div>
        <div className="float-dot dot-5"></div>
      </div>
    </div>
  );
};

export default MemeHome;
