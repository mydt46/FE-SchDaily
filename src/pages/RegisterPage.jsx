import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import Input from '../components/Input';
import Button from '../components/Button';
import authApi from '../api/authApi';
import styles from './LoginPage.module.css'; // Reuse form, divider, and link styles

const RegisterPage = () => {
  const navigate = useNavigate();

  // Form states
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);

  // Status states
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  const validate = () => {
    const newErrors = {};

    if (!fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!username.trim()) {
      newErrors.username = 'Username is required';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Confirm password is required';
    } else if (confirmPassword !== password) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!agreeTerms) {
      newErrors.agreeTerms = 'You must agree to the Terms of Service';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError(null);
    setSuccessMessage(null);

    if (!validate()) return;

    setIsLoading(true);
    try {
      await authApi.signUp(username, email, password, confirmPassword, fullName);
      
      setSuccessMessage('Registration successful! Redirecting to login...');
      
      // Auto redirect after 2s
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      setApiError(err.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleRegister = () => {
    setIsLoading(true);
    setTimeout(() => {
      localStorage.setItem('token', 'Bearer mock-google-token-xyz123');
      localStorage.setItem('username', 'Google User');
      setIsLoading(false);
      navigate('/dashboard');
    }, 1000);
  };

  return (
    <AuthLayout subtitle="Create an account to start organizing your home.">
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

      {successMessage && (
        <div style={{
          backgroundColor: 'var(--color-success-light)',
          border: '1px solid #d4ebd6',
          color: 'var(--color-success)',
          padding: '12px 16px',
          borderRadius: 'var(--radius-md)',
          fontSize: '0.875rem',
          fontWeight: 500,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '16px',
        }} role="alert">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span>{successMessage}</span>
        </div>
      )}

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <Input
          label="Full Name"
          type="text"
          placeholder="Enter your full name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          error={errors.fullName}
          disabled={isLoading}
          required
        />

        <Input
          label="Username"
          type="text"
          placeholder="Choose a username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          error={errors.username}
          disabled={isLoading}
          required
        />

        <Input
          label="Email Address"
          type="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          disabled={isLoading}
          required
        />

        <Input
          label="Password"
          type="password"
          placeholder="Min. 6 characters"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          disabled={isLoading}
          required
        />

        <Input
          label="Confirm Password"
          type="password"
          placeholder="Re-enter your password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={errors.confirmPassword}
          disabled={isLoading}
          required
        />

        <div className={styles.optionsRow} style={{ flexWrap: 'wrap', gap: '8px' }}>
          <label className={styles.rememberMeLabel} style={{ alignItems: 'flex-start' }}>
            <input
              type="checkbox"
              className={styles.checkbox}
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              disabled={isLoading}
              style={{ marginTop: '3px' }}
            />
            <span style={{ fontSize: '0.85rem', lineHeight: '1.4' }}>
              I agree to the{' '}
              <span className={styles.forgotPassword} onClick={() => alert('Terms of Service policy details.')}>Terms of Service</span>
              {' '}and{' '}
              <span className={styles.forgotPassword} onClick={() => alert('Privacy Policy details.')}>Privacy Policy</span>
            </span>
          </label>
          {errors.agreeTerms && (
            <p style={{
              color: 'var(--color-error)',
              fontSize: '0.75rem',
              fontWeight: 500,
              width: '100%',
              margin: '4px 0 0 24px',
            }}>{errors.agreeTerms}</p>
          )}
        </div>

        <Button type="submit" loading={isLoading}>
          Sign Up
        </Button>

        <div className={styles.divider}>or</div>

        <Button variant="google" onClick={handleGoogleRegister} disabled={isLoading}>
          Continue with Google
        </Button>
      </form>

      <p className={styles.footerText}>
        Already have an account?{' '}
        <Link to="/login" className={styles.link}>
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
};

export default RegisterPage;
