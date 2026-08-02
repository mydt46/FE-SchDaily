import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import Input from '../components/Input';
import Button from '../components/Button';
import authApi from '../api/authApi';
import styles from './LoginPage.module.css';

const LoginPage = () => {
  const navigate = useNavigate();

  // Form states
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  // Status states
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState(null);

  // Pre-fill username if rememberMe was previously checked
  useEffect(() => {
    const savedUsername = localStorage.getItem('remembered_username');
    if (savedUsername) {
      setUsername(savedUsername);
      setRememberMe(true);
    }
  }, []);

  const validate = () => {
    const newErrors = {};
    if (!username.trim()) {
      newErrors.username = 'Username is required';
    }
    if (!password) {
      newErrors.password = 'Password is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError(null);

    if (!validate()) return;

    setIsLoading(true);
    try {
      // Call authentication API
      const token = await authApi.login(username, password, rememberMe);
      
      // Save token and username
      localStorage.setItem('token', token);
      localStorage.setItem('username', username);

      if (rememberMe) {
        localStorage.setItem('remembered_username', username);
      } else {
        localStorage.removeItem('remembered_username');
      }

      // Redirect to dashboard
      navigate('/dashboard');
    } catch (err) {
      setApiError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    setIsLoading(true);
    // Simulate API delay
    setTimeout(() => {
      localStorage.setItem('token', 'Bearer mock-google-token-xyz123');
      localStorage.setItem('username', 'Google User');
      setIsLoading(false);
      navigate('/dashboard');
    }, 1000);
  };

  return (
    <AuthLayout subtitle="Welcome back! Please enter your details.">
      {apiError && (
        <div className={styles.alertError} role="alert">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <span>{apiError}</span>
        </div>
      )}

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <Input
          label="Username"
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          error={errors.username}
          disabled={isLoading}
          required
        />

        <Input
          label="Password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          disabled={isLoading}
          required
        />

        <div className={styles.optionsRow}>
          <label className={styles.rememberMeLabel}>
            <input
              type="checkbox"
              className={styles.checkbox}
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              disabled={isLoading}
            />
            <span>Remember me</span>
          </label>
          <span 
            className={styles.forgotPassword} 
            onClick={() => alert('Password reset flow is not implemented in this demo.')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                alert('Password reset flow is not implemented in this demo.');
              }
            }}
          >
            Forgot password?
          </span>
        </div>

        <Button type="submit" loading={isLoading}>
          Log In
        </Button>

        <div className={styles.divider}>or</div>

        <Button variant="google" onClick={handleGoogleLogin} disabled={isLoading}>
          Continue with Google
        </Button>
      </form>

      <p className={styles.footerText}>
        Don't have an account?{' '}
        <Link to="/register" className={styles.link}>
          Sign up
        </Link>
      </p>
    </AuthLayout>
  );
};

export default LoginPage;
