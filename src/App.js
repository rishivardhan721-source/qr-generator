import React, { useState, useRef } from 'react';
// CHANGE 1: Import QRCodeSVG as a named export
import { QRCodeSVG } from 'qrcode.react'; 
import './App.css';

function App() {
  const [keyword, setKeyword] = useState('');
  const [qrValue, setQrValue] = useState('');
  const qrCodeRef = useRef(null);

  const handleGenerate = (e) => {
    e.preventDefault();
    if (!keyword) {
      alert("Please enter a keyword or URL.");
      return;
    }
    setQrValue(keyword);
  };

  const handleDownload = () => {
    // This logic still works perfectly because we are still looking for an <svg> element
    const svg = qrCodeRef.current.querySelector('svg');
    if (svg) {
      const svgData = new XMLSerializer().serializeToString(svg);
      const blob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `qrcode-${qrValue}.svg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="app-container">
      <div className="qr-generator-card">
        <h1>React QR Code Generator</h1>
        <p>Enter text or a URL to generate a QR code.</p>

        <form onSubmit={handleGenerate} className="input-form">
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="e.g., https://google.com"
          />
          <button type="submit">Generate</button>
        </form>

        {qrValue && (
          <div className="qr-code-container" ref={qrCodeRef}>
            <div className="qr-code-wrapper">
              {/* CHANGE 2: Use the QRCodeSVG component */}
              <QRCodeSVG
                value={qrValue}
                size={256}
                level={"H"}
                includeMargin={true}
                bgColor={"#ffffff"}
                fgColor={"#000000"}
              />
            </div>
            <p className="qr-keyword">QR Code for: "{qrValue}"</p>
            <button onClick={handleDownload} className="download-btn">
              Download SVG
            </button>
          </div>
        )}
      </div>
       
    </div>
  );
}

export default App;