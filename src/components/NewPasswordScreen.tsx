import React, { useState } from 'react';
import { ScreenType } from '../App';
import '../styles/NewPasswordScreen.css';

// Import images
import backArrow from '../resources/back.png';
import logoImg from '../resources/fintree.png';
import lockIcon from '../resources/padlock.png';
import eyeOpen from '../resources/view.png';
import eyeClosed from '../resources/hide.png';

interface NewPasswordScreenProps {
  onNavigate: (screen: ScreenType) => void;
}

const NewPasswordScreen: React.FC<NewPasswordScreenProps> = ({ onNavigate }) => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="new-password-screen">
      <button className="back-button" onClick={() => onNavigate('otp' as ScreenType)}>
        <img src={backArrow} alt="Go back" />
      </button>

      <div className="new-password-content">
        <img src={logoImg} alt="App logo" className="new-password-logo" />
        
        <h1 className="new-password-title">Enter New Password</h1>
        <p className="new-password-subtitle">Please enter your new password</p>

        <div className="password-input-group">
          <img src={lockIcon} alt="Password" className="input-icon" />
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            <img src={showPassword ? eyeOpen : eyeClosed} alt="" />
          </button>
        </div>

        <div className="password-input-group">
          <img src={lockIcon} alt="Confirm Password" className="input-icon" />
          <input
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Re-Enter Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            aria-label={showConfirmPassword ? "Hide password" : "Show password"}
          >
            <img src={showConfirmPassword ? eyeOpen : eyeClosed} alt="" />
          </button>
        </div>

        <button 
          className="verify-button" 
          onClick={() => onNavigate('login')}
          disabled={!password || !confirmPassword || password !== confirmPassword}
        >
          Verify
        </button>
      </div>
    </div>
  );
};

export default NewPasswordScreen;