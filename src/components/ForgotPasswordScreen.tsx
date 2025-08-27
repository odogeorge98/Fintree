import React, { useState } from 'react';
import { ScreenType } from '../App';
import '../styles/ForgotPasswordScreen.css';

// Import images
import backArrow from '../resources/back.png';
import mailIcon from '../resources/mail.png';
import phoneIcon from '../resources/phone-call.png';
import forgotPasswordImage from '../resources/open.png';

interface ForgotPasswordScreenProps {
  onNavigate: (screen: ScreenType) => void;
}

const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({ onNavigate }) => {
  const [selectedMethod, setSelectedMethod] = useState<'email' | 'phone'>('email');
  const [email, setEmail] = useState('udafiamoses@gmail.com');
  const [phone, setPhone] = useState('+2347069270023');

  return (
    <div className="forgot-password-screen">
      <button className="back-button" onClick={() => onNavigate('login')}>
        <img src={backArrow} alt="Go back" />
      </button>

      <div className="forgot-password-content">
        <h1 className="forgot-password-title">Forgot Password</h1>
        <p className="forgot-password-subtitle">Select a secure contact method to reset your password safely</p>
        
        {/* Moved image after the title and subtitle */}
        <img src={forgotPasswordImage} alt="Forgot Password" className="forgot-password-image" />

        <div className="contact-methods">
          <div 
            className={`method-option ${selectedMethod === 'email' ? 'selected' : ''}`}
            onClick={() => setSelectedMethod('email')}
          >
            <img src={mailIcon} alt="Email" className="method-icon" />
            <div className="method-details">
              <span className="method-label">Email</span>
              {selectedMethod === 'email' ? (
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="method-input"
                  placeholder="Enter your email"
                />
              ) : (
                <span className="method-value">{email}</span>
              )}
            </div>
          </div>

          <div 
            className={`method-option ${selectedMethod === 'phone' ? 'selected' : ''}`}
            onClick={() => setSelectedMethod('phone')}
          >
            <img src={phoneIcon} alt="Phone" className="method-icon" />
            <div className="method-details">
              <span className="method-label">SMS</span>
              {selectedMethod === 'phone' ? (
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="method-input"
                  placeholder="Enter your phone number"
                />
              ) : (
                <span className="method-value">{phone}</span>
              )}
            </div>
          </div>
        </div>

        <button 
          className="continue-button" 
          onClick={() => onNavigate('otp' as ScreenType)}
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default ForgotPasswordScreen;