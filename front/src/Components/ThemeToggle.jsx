// components/ThemeToggle.jsx
import React, { useState } from 'react';

function ThemeToggle() {
  const [isdark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isdark);
    document.body.classList.toggle('bg-dark', !isdark);
    document.body.classList.toggle('text-white', !isdark);
  };

  return (
    <button className="btn btn-outline-light" onClick={toggleTheme}>
      {isdark ? <i className="bi bi-sun-fill"></i> : <i className="bi bi-moon-fill"></i>}
    </button>
  );
}

export default ThemeToggle;