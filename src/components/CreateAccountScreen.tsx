import React, { useState } from 'react';
import { ScreenType } from '../App';
import '../styles/CreateAccountScreen.css';

// Import images
import backArrow from '../resources/back.png';
import userIcon from '../resources/user.png';
import mailIcon from '../resources/mail.png';
import lockIcon from '../resources/padlock.png';
import googleIcon from '../resources/google.png';
import facebookIcon from '../resources/communication.png';
import logoImg from '../resources/fintree.png';
import eyeOpen from '../resources/view.png';
import eyeClosed from '../resources/hide.png';

interface CreateAccountScreenProps {
  onNavigate: (screen: ScreenType) => void;
}

const CreateAccountScreen: React.FC<CreateAccountScreenProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  return (
    <div className="create-account-screen">
      {/* Back button at top left */}
      <button className="back-button" onClick={() => onNavigate('onboarding3')}>
        <img src={backArrow} alt="Go back" />
      </button>

      <div className="create-account-content">
        {/* Added logo */}
        <img src={logoImg} alt="App logo" className="create-account-logo" />
        
        <h1 className="create-account-title">Create Account</h1>
        <p className="create-account-subtitle">Looks like you don't have an account</p>

        <form className="create-account-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <img src={userIcon} alt="Name" className="input-icon" />
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="input-group">
            <img src={mailIcon} alt="Email" className="input-icon" />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="input-group password-group">
            <img src={lockIcon} alt="Password" className="input-icon" />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleInputChange}
              required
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

          <div className="input-group password-group">
            <img src={lockIcon} alt="Confirm Password" className="input-icon" />
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              required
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

          <button type="submit" className="create-account-btn">Create Account</button>
        </form>

        <div className="divider">
          <span className="line" />
          <span className="or">Or Login with</span>
          <span className="line" />
        </div>

        <div className="social-login">
          <button type="button" className="social-btn">
            <img src={googleIcon} alt="Google" />
            <span>Login With Google</span>
          </button>

          <button type="button" className="social-btn">
            <img src={facebookIcon} alt="Facebook" />
            <span>Login With Facebook</span>
          </button>
        </div>

        <div className="login-redirect">
          <span>Already have an account?</span>
          <button onClick={() => onNavigate('login')}>Login</button>
        </div>
      </div>
    </div>
  );
};

export default CreateAccountScreen;