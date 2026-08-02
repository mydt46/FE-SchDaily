import React from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import Button from '../components/Button';
import styles from './ErrorPage.module.css';

const ErrorPage = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate('/dashboard');
  };

  const handleTryAgain = () => {
    window.location.reload();
  };

  return (
    <AuthLayout subtitle="System Alert">
      <div className={styles.errorContainer}>
        <div className={styles.illustration} aria-hidden="true">
          {/* Sad/broken cleaning bucket and bubble vector */}
          <svg viewBox="0 0 100 100" width="120" height="120">
            {/* Spill puddle */}
            <path
              d="M10 85 C30 80, 70 80, 90 85 C80 92, 20 92, 10 85 Z"
              fill="var(--color-primary-light)"
              opacity="0.7"
            />
            {/* Tipped bucket outline */}
            <rect
              x="25"
              y="35"
              width="45"
              height="45"
              rx="4"
              transform="rotate(-20, 47, 57)"
              fill="none"
              stroke="var(--color-primary)"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            {/* Water splash lines */}
            <path
              d="M15 65 C18 60, 22 62, 25 58"
              fill="none"
              stroke="var(--color-primary)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M75 75 C78 72, 82 74, 85 70"
              fill="none"
              stroke="var(--color-primary)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {/* Exclamation point on bucket */}
            <path
              d="M52 48 L50 58"
              fill="none"
              stroke="var(--color-error)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle cx="49" cy="65" r="2.5" fill="var(--color-error)" />
          </svg>
        </div>

        <h2 className={styles.heading}>Oops! Something went wrong</h2>
        <p className={styles.description}>
          We hit a snag loading the cleaning schedule. The server might be temporarily offline.
        </p>

        <div className={styles.buttonGroup}>
          <Button onClick={handleGoHome}>
            Go to Homepage
          </Button>
          <Button variant="secondary" onClick={handleTryAgain}>
            Try Again
          </Button>
        </div>
      </div>
    </AuthLayout>
  );
};

export default ErrorPage;
