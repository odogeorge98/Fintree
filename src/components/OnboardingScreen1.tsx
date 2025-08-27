import React from 'react';
import { ScreenType } from '../App';
import '../styles/OnboardingScreen.css';
import trend from '../resources/trend.png';
import arrow from '../resources/turn-right.png';

interface OnboardingScreenProps {
  onNavigate: (screen: ScreenType) => void;
}

const OnboardingScreen1: React.FC<OnboardingScreenProps> = ({ onNavigate }) => {
  return (
    <div className="onboarding-screen">
      <div className="header-gradient"></div>
      <div className="left-circle">
        <img src={trend} alt="Finance Icon" />
      </div>
      <div className="onboarding-content">
        <h1>Finance at Your Fingertips</h1>
        <div className="subtitle-section">
          <img src={arrow} alt="Arrow" className="arrow-icon" />
          <p className="onboarding-subtitle">Get a clear picture of your finances: Know your income and expenses at a glance.</p>
        </div>
        <hr className="separator-line" />
        <div className="pagination">
          <div className="active-bar"></div>
          <div className="dot"></div>
          <div className="dot"></div>
        </div>
      </div>
      <button className="next-button" onClick={() => onNavigate('onboarding2')}>
        NEXT
      </button>
    </div>
  );
};

export default OnboardingScreen1;