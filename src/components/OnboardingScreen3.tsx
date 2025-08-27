import React from 'react';
import { ScreenType } from '../App';
import '../styles/OnboardingScreen.css';
import bank from '../resources/bank-building.png';
import arrow from '../resources/turn-right.png';

interface OnboardingScreenProps {
  onNavigate: (screen: ScreenType) => void;
}

const OnboardingScreen3: React.FC<OnboardingScreenProps> = ({ onNavigate }) => {
  return (
    <div className="onboarding-screen">
      <div className="header-gradient"></div>
      <div className="left-circle">
        <img src={bank} alt="Security Icon" />
      </div>
      <div className="onboarding-content">
        <h1>Secure & Protected</h1>
        <div className="subtitle-section">
          <img src={arrow}  alt="Arrow" className="arrow-icon" />
          <p className="onboarding-subtitle">Your financial data is encrypted and secure. Bank-level protection for your peace of mind.</p>
        </div>
        <hr className="separator-line" />
        <div className="pagination">
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="active-bar"></div>
        </div>
      </div>
      <button className="next-button" onClick={() => onNavigate('login')}>
        GET STARTED
      </button>
    </div>
  );
};

export default OnboardingScreen3;