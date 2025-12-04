import React, { useState } from 'react';

const About = () => {
  const [profileImage, setProfileImage] = useState('https://via.placeholder.com/150');

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setProfileImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>About Me</h1>
      <img src={profileImage} alt="Profile Picture" style={{ borderRadius: '50%', marginBottom: '20px', width: '150px', height: '150px' }} />
      <input type="file" accept="image/*" onChange={handleImageUpload} style={{ marginBottom: '20px' }} />
      <p style={{ fontSize: '18px', lineHeight: '1.6' }}>
        Hello! I am Kajamuthulakshmi.I had completed my Schooling in The Lakshmi Mills Higher Secondary School,Kovipatti.
        I currently pursued my B.Tech in Information Technology From National Engineering College,Kovilpatti.
      </p>
    </div>
  );
};

export default About;
 //about la profile photo upload pannure mathiri irukanu