import React, { useState } from 'react';

const LoginForm = () => {
  // Email aur password store karne ke liye state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Form submit hone par ye function chalega
  const handleSubmit = (e) => {
    e.preventDefault(); // page reload hone se rokta hai
    console.log('Email:', email);
    console.log('Password:', password);
    // yahan aap API call ya validation add kar sakti hain
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2>Login</h2>

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          required
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    width: '300px',
    gap: '10px',
  },
};

export default LoginForm;