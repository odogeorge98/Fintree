import React, { useState } from 'react';
import OnboardingScreen1 from './components/OnboardingScreen1';
import OnboardingScreen2 from './components/OnboardingScreen2';
import OnboardingScreen3 from './components/OnboardingScreen3';
import LoginScreen from './components/LoginScreen';
import CreateAccountScreen from './components/CreateAccountScreen';
import ForgotPasswordScreen from './components/ForgotPasswordScreen';
import OTPScreen from './components/OTPScreen';
import NewPasswordScreen from './components/NewPasswordScreen';
import Dashboard from './components/DashboardPage'; // Import the Dashboard component
import './styles/App.css';

export type ScreenType = 'onboarding1' | 'onboarding2' | 'onboarding3' | 'login' | 'create' | 'forgotPassword' | 'otp' | 'newPassword' | 'home';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('onboarding1');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'onboarding1':
        return <OnboardingScreen1 onNavigate={setCurrentScreen} />;
      case 'onboarding2':
        return <OnboardingScreen2 onNavigate={setCurrentScreen} />;
      case 'onboarding3':
        return <OnboardingScreen3 onNavigate={setCurrentScreen} />;
      case 'login':
        return <LoginScreen onNavigate={setCurrentScreen} />;
      case 'create':
        return <CreateAccountScreen onNavigate={setCurrentScreen} />;
      case 'forgotPassword':
        return <ForgotPasswordScreen onNavigate={setCurrentScreen} />;
      case 'otp':
        return <OTPScreen onNavigate={setCurrentScreen} />;
      case 'newPassword':
        return <NewPasswordScreen onNavigate={setCurrentScreen} />;
      case 'home':
        return <Dashboard />; // Render the Dashboard component for the 'home' screen
      default:
        return <OnboardingScreen1 onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <div className="app">
      {renderScreen()}
    </div>
  );
};

export default App;