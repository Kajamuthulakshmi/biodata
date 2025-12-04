import React, { useState } from 'react';

const FormCreate = ({ addBiodata, editingData }) => {
  const [formData, setFormData] = useState(editingData || {
    degree: '',
    college: '',
    schooling: '',
    marks: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addBiodata(formData);
    setFormData({
      degree: '',
      college: '',
      schooling: '',
      marks: ''
    });
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Form</h1>
      <form onSubmit={handleSubmit} style={{ maxWidth: '400px', margin: '0 auto' }}>
        <div style={{ marginBottom: '10px' }}>
          <label>Degree:</label>
          <input
            type="text"
            name="degree"
            value={formData.degree}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>College:</label>
          <input
            type="text"
            name="college"
            value={formData.college}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Schooling:</label>
          <input
            type="text"
            name="schooling"
            value={formData.schooling}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Marks:</label>
          <input
            type="text"
            name="marks"
            value={formData.marks}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>
        <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', cursor: 'pointer' }}>
          {editingData ? 'Update Biodata' : 'Add Biodata'}
        </button>
        
      </form>
    </div>
  );
};

export default FormCreate;
//form la include panna data form la kela kammikanu athula edit and delete option venu anga edit or delete panna home page laium anthe data chage akanu