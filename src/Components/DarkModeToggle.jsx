import { useEffect } from 'react';

export default function DarkModeToggle({ darkMode, setDarkMode }) {
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  return (
    <div className='dark-mode-toggle'>
      <button 
        onClick={() => setDarkMode(!darkMode)}
        className='toggle-btn'
        title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      >
        {darkMode ? '☀️ Light' : '🌙 Dark'}
      </button>
    </div>
  );
}