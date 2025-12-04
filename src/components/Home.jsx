import React from 'react';

const Home = ({ biodata, onEdit, onDelete }) => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Home - Biodata</h1>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid #ddd', padding: '8px', backgroundColor: '#050505ff' }}>Degree</th>
            <th style={{ border: '1px solid #ddd', padding: '8px', backgroundColor: '#131212ff' }}>College</th>
            <th style={{ border: '1px solid #ddd', padding: '8px', backgroundColor: '#141212ff' }}>Schooling</th>
            <th style={{ border: '1px solid #ddd', padding: '8px', backgroundColor: '#111010ff' }}>Marks</th>
            <th style={{ border: '1px solid #ddd', padding: '8px', backgroundColor: '#131212ff' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {biodata.map((item, index) => (
            <tr key={index}>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{item.degree}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{item.college}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{item.schooling}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{item.marks}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                <button onClick={() => onEdit(index)} style={{ marginRight: '5px', padding: '5px 10px', backgroundColor: '#4CAF50', color: 'white', border: 'none', cursor: 'pointer' }}>Edit</button>
                <button onClick={() => onDelete(index)} style={{ padding: '5px 10px', backgroundColor: '#f44336', color: 'white', border: 'none', cursor: 'pointer' }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Home;
