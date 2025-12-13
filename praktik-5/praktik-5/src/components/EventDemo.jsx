import React, { useState } from 'react';

const EventDemo = () => {
  // State untuk menyimpan informasi yang akan ditampilkan
  const [message, setMessage] = useState('');
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [keyInfo, setKeyInfo] = useState('');

  // --- Click Events ---
  const handleClick = () => {
    setMessage('Tombol diklik!');
  };

  const handleDoubleClick = () => {
    setMessage('Double click terdeteksi!');
  };

  // --- Mouse Events ---
  const handleMouseMove = (event) => {
    // Memperbarui posisi berdasarkan event clientX dan clientY
    setPosition({
      x: event.clientX,
      y: event.clientY
    });
  };

  const handleMouseEnter = () => {
    setMessage('Mouse masuk area!');
  };

  const handleMouseLeave = () => {
    setMessage('Mouse keluar area!');
  };

  // --- Keyboard Events ---
  const handleKeyDown = (event) => {
    // Menampilkan kunci dan kode dari keyboard event
    setKeyInfo(`Key: ${event.key}, Code: ${event.code}`);
  };

  const handleKeyUp = () => {
    // Menghilangkan info kunci setelah 1 detik setelah tombol dilepas
    setTimeout(() => setKeyInfo(''), 1000);
  };

  // --- Context Menu (Right Click) ---
  const handleContextMenu = (event) => {
    event.preventDefault(); // Mencegah munculnya context menu default browser
    setMessage('Context menu dicegah!');
  };

  // Struktur JSX (UI) komponen
  return (
    <div className="event-demo">
      <h2>Demo Penanganan Event 🖱️</h2>
      
      {/* 1. Button Events */}
      <div className="button-group">
        <button onClick={handleClick} className="btn btn-primary">
          Klik Saya (onClick)
        </button>
        <button onDoubleClick={handleDoubleClick} className="btn btn-secondary">
          Double Klik Saya (onDoubleClick)
        </button>
        <button onContextMenu={handleContextMenu} className="btn btn-warning">
          Right Click Saya (onContextMenu)
        </button>
      </div>
      
      <hr />

      {/* 2. Mouse Area */}
      <div 
        className="mouse-area"
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{ 
          border: '1px solid #ccc', 
          padding: '20px', 
          marginTop: '20px', 
          backgroundColor: '#f9f9f9'
        }}
      >
        <h3>Area Interaksi Mouse 🐭</h3>
        <p>Arahkan mouse di dalam kotak ini.</p>
        <p>Posisi: **X: {position.x}, Y: {position.y}**</p>
      </div>

      <hr />

      {/* 3. Keyboard Input */}
      <div className="keyboard-demo">
        <h3>Demo Keyboard Events ⌨️</h3>
        <input
          type="text"
          placeholder="Ketik sesuatu di sini..."
          onKeyDown={handleKeyDown}
          onKeyUp={handleKeyUp}
          className="keyboard-input"
          style={{ padding: '10px', width: '300px' }}
        />
        {keyInfo && <p className="key-info">**{keyInfo}**</p>}
      </div>
      
      <hr />

      {/* 4. Message Display */}
      {message && (
        <div 
          className="message-box" 
          style={{ 
            border: '2px solid green', 
            padding: '10px', 
            marginTop: '20px', 
            backgroundColor: '#e6ffe6'
          }}
        >
          **Pesan:** {message}
        </div>
      )}
    </div>
  );
};

export default EventDemo;