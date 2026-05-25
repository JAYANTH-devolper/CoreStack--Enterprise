import React, { useState } from 'react';

interface LoginPageProps {
  onLoginSuccess: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (email === 'admin@test.com' && password === '123456') {
      setError('');
      onLoginSuccess();
      return;
    }

    setError('Invalid credentials. Please use admin@test.com and password 123456.');
  };

  return (
    <div className="login-page">
      <div className="login-card glass-panel">
        <h2>WorkSphere Admin Login</h2>
        <p className="login-subtitle">Enter the administrator credentials to continue.</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="admin@test.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="123456"
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="login-button">
            Sign In
          </button>
        </form>

        <div className="login-footer">
          <span>Admin ID:</span>
          <strong>admin@test.com</strong>
          <span>Password:</span>
          <strong>123456</strong>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
