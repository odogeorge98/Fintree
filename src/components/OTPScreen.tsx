import React, { useState, useRef, useEffect } from 'react';
import { ScreenType } from '../App';
import '../styles/OTPScreen.css';
import forgotPasswordImage from '../resources/open.png';

// Import images
import backArrow from '../resources/back.png';
import logoImg from '../resources/fintree.png';

interface OTPScreenProps {
  onNavigate: (screen: ScreenType) => void;
}

const OTPScreen: React.FC<OTPScreenProps> = ({ onNavigate }) => {
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timeLeft, setTimeLeft] = useState(46);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    // Timer countdown
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  // optional: focus the first input on mount
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return; // Only allow numbers

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus to next input
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      // Move focus to previous input on backspace
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 4);
    if (/^\d+$/.test(pastedData)) {
      const newOtp = [...otp];
      for (let i = 0; i < pastedData.length; i++) {
        if (i < 4) newOtp[i] = pastedData[i];
      }
      setOtp(newOtp);
      // focus after paste: focus the first empty or last input
      const firstEmpty = newOtp.findIndex((d) => d === '');
      if (firstEmpty === -1) {
        inputRefs.current[3]?.focus();
      } else {
        inputRefs.current[firstEmpty]?.focus();
      }
    }
  };

  return (
    <div className="otp-screen">
      <button className="back-button" onClick={() => onNavigate('forgotPassword' as ScreenType)}>
        <img src={backArrow} alt="Go back" />
      </button>

      <div className="otp-content">
        
        
        <h1 className="otp-title">Enter OTP Code</h1>
        <p className="otp-subtitle">Enter four digits code sent to +2347069270023</p>
<img src={forgotPasswordImage} alt="Forgot Password" className="forgot-password-image" />
        <div className="otp-inputs">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => { inputRefs.current[index] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={index === 0 ? handlePaste : undefined}
              className="otp-input"
            />
          ))}
        </div>

        <p className="timer-text">
          You can resend the code in <span className="timer">{timeLeft}</span> seconds.
        </p>

        <button className="resend-button">
          Resend code
        </button>

        <button 
          className="verify-button" 
          onClick={() => onNavigate('newPassword' as ScreenType)}
          disabled={otp.some(digit => digit === '')}
        >
          Verify
        </button>
      </div>
    </div>
  );
};

export default OTPScreen;
