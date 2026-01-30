import React, { useEffect, useState } from "react";
import "./App.css";

const App = () => {
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRefreshKey((prev) => prev + 1);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const renderDots = (count, baseDelay) => {
    return Array.from({ length: count }).map((_, i) => (
      <span
        key={i}
        className="energy-dot"
        style={{
          "--d": `${baseDelay + i * 0.005}s`, 
          "--clr": `hsl(${200 + Math.random() * 160}, 100%, 60%)`, // 
        }}
      ></span>
    ));
  };

  return (
    <div className="main-viewport" key={refreshKey}>
      <div className="glass-container">
        <div className="status-bar">
          <span className="blink">●</span> SYSTEM ACTIVE
        </div>
        
        <div className="scale-wrapper">
          {/* স্ট্যান্ড */}
          <div className="pillar">
            {renderDots(43, 0.4)}
          </div>

          <div className="moving-part">
            {/* মেইন দণ্ড */}
            <div className="cross-beam">
              {renderDots(60, 0)}
            </div>

            {/* বাম সাইড */}
            <div className="hanger left-side">
              <div className="wire">{renderDots(12, 0.8)}</div>
              <div className="base-plate">{renderDots(25, 1.1)}</div>
            </div>

            {/* ডান সাইড */}
            <div className="hanger right-side">
              <div className="wire">{renderDots(12, 0.8)}</div>
              <div className="base-plate">{renderDots(25, 1.1)}</div>
            </div>
          </div>
        </div>

        <div className="footer-text">
          <p>Developer by</p>
          <a href="https://dev-jakaria-hossain.netlify.app/" target="_blank"  className="developer-name" >JAKARIA</a>
        </div>
      </div>
      
      
      <div className="bg-glow"></div>
    </div>
  );
};

export default App;