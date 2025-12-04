import React from 'react';

const Navbar = ({ setCurrentPage }) => {
  return (
    <nav style={{ backgroundColor: '#333', padding: '10px', marginBottom: '20px' }}>
      <ul style={{ listStyleType: 'none', display: 'flex', justifyContent: 'center', margin: 0, padding: 0 }}>
        <li style={{ margin: '0 15px' }}>
          <button onClick={() => setCurrentPage('home')} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '16px' }}>Home</button>
        </li>
        <li style={{ margin: '0 15px' }}>
          <button onClick={() => setCurrentPage('about')} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '16px' }}>About Me</button>
        </li>
        <li style={{ margin: '0 15px' }}>
          <button onClick={() => setCurrentPage('form')} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '16px' }}>Form Create</button>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
