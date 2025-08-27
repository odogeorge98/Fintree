import React, { useState } from 'react';
import { ScreenType } from '../App';
import '../styles/LoginScreen.css';

// Import images from src/resources so bundler resolves them
import logoImg from '../resources/fintree.png';
import mailIcon from '../resources/mail.png';
import lockIcon from '../resources/padlock.png';
import eyeOpen from '../resources/view.png';
import eyeClosed from '../resources/hide.png';
import googleIcon from '../resources/google.png';
import facebookIcon from '../resources/communication.png';
import backArrow from '../resources/back.png';

interface LoginScreenProps {
  onNavigate: (screen: ScreenType) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // simple validation example: require password length >= 6
    if (!password || password.length < 6) {
      setPasswordError('Password must be at least 6 characters.');
      return;
    }

    // clear any error and continue
    setPasswordError('');
    onNavigate('home' as ScreenType);
  };

  return (
    <div className="login-screen">
      {/* Back button at top left */}
      <button className="back-button" onClick={() => onNavigate('onboarding3')}>
        <img src={backArrow} alt="Go back" />
      </button>

      <div className="login-content">
        <img src={logoImg} alt="App logo" className="login-logo" />

        <h1 className="login-title">Welcome Back</h1>
        <p className="login-subtitle">Log into your account using email</p>

        <form className="login-form" onSubmit={handleSubmit}>
          <label className="input-wrap" htmlFor="email">
            <img src={mailIcon} alt="" aria-hidden className="input-icon" />
            <input
              id="email"
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </label>

          <div className="password-container">
            <label
              className={`input-wrap password-wrap ${passwordError ? 'input-error' : ''}`}
              htmlFor="password"
            >
              <img src={lockIcon} alt="" aria-hidden className="input-icon" />
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (passwordError) setPasswordError('');
                }}
                required
                autoComplete="current-password"
                aria-invalid={!!passwordError}
                aria-describedby={passwordError ? 'password-error' : undefined}
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                <img src={showPassword ? eyeOpen : eyeClosed} alt="" />
              </button>
            </label>

            {/* Forgot Password Link */}
            <button 
              type="button" 
              className="forgot-password-link"
              onClick={() => onNavigate('forgotPassword' as ScreenType)}
            >
              Forgot Password?
            </button>
          </div>

          {passwordError && (
            <div id="password-error" className="error-text" role="alert">
              {passwordError}
            </div>
          )}

          <button type="submit" className="login-button">Login</button>
        </form>

        <div className="divider">
          <span className="line" />
          <span className="or">Or</span>
          <span className="line" />
        </div>

        <div className="socials">
          <button
            type="button"
            className="social-btn"
          >
            <img src={googleIcon} alt="Google" />
            <span>Login With Google</span>
          </button>

          <button
            type="button"
            className="social-btn outline"
          >
            <img src={facebookIcon} alt="Facebook" />
            <span>Login With Facebook</span>
          </button>
        </div>

        <div className="signup-row">
          <span>First time here?</span>
          <button className="signup-link" onClick={() => onNavigate('create')}>Sign up</button>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;