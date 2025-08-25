import React, { useState } from 'react';
import styles from './SignupForm.module.css';

const SignupForm = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [d, setd] = useState([]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      console.log("Submitting data...");
      const response = await fetch('http://localhost:5000/api/insertdata', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();
      console.log(result);

      if (response.ok) {
        alert('✅ Signup successful!');
        setFormData({ email: '', password: '' });
      } else {
        alert(`❌ Error: ${result.message}`);
      }
    } catch (error) {
      console.error('Signup error:', error);
    }
  };
  const get = async (e) => {
    e.preventDefault();
    try {
      console.log("Fetching all data...");
      const response = await fetch('http://localhost:5000/api/getdata', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      const result = await response.json();
      console.log(result);
      setd(result);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Sign Up</h2>
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            className={styles.input}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            className={styles.input}
            required
          />
        </div>

        <button type="submit" className={styles.button}>Sign Up</button>
        <button type="button" onClick={get} className={styles.button}>Get Data</button>
      </form>

      <div>
        {d.length > 0 ? (
          d.map((user, index) => (
             <div key={index} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', borderBottom: '1px solid #ccc', fontFamily: 'Arial', fontSize: '14px' }}>
        <span><strong>Email:</strong> {user.email}</span>
        <span><strong>Password:</strong> {user.password}</span>
        <span><strong>ID:</strong> {user._id}</span>
      </div>
          ))
        ) : (
          <p>No users found</p>
        )}
      </div>
    </div>
  );
};

export default SignupForm;
