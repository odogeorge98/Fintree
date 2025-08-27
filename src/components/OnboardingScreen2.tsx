import React from 'react';
import { ScreenType } from '../App';
import '../styles/OnboardingScreen.css';
import money from '../resources/money-bag.png';
import arrow from '../resources/turn-right.png';

interface OnboardingScreenProps {
  onNavigate: (screen: ScreenType) => void;
}

const OnboardingScreen2: React.FC<OnboardingScreenProps> = ({ onNavigate }) => {
  return (
    <div className="onboarding-screen">
      <div className="header-gradient"></div>
      <div className="left-circle">
        <img src={money} alt="Simplified Icon" />
      </div>
      <div className="onboarding-content">
        <h1>Your Money Simplified</h1>
        <div className="subtitle-section">
          <img src={arrow} alt="Arrow" className="arrow-icon" />
          <p className="onboarding-subtitle">Access everything in one place. Manage accounts and get financial clarity at your fingertips</p>
        </div>
        <hr className="separator-line" />
        <div className="pagination">
          <div className="dot"></div>
          <div className="active-bar"></div>
          <div className="dot"></div>
        </div>
      </div>
      <button className="next-button" onClick={() => onNavigate('onboarding3')}>
        NEXT
      </button>
    </div>
  );
};

export default OnboardingScreen2;