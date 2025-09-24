import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { LandingPage } from './components/LandingPage';
import { Authentication } from './components/Authentication';
import { OnboardingWizard } from './components/OnboardingWizard';
import { Dashboard } from './components/Dashboard';
import { Leaderboard } from './components/Leaderboard';
import { Challenges } from './components/Challenges';
import { Resources } from './components/Resources';

type AppState = 'landing' | 'auth' | 'onboarding' | 'dashboard' | 'leaderboard' | 'challenges' | 'resources';

export default function App() {
  const [currentState, setCurrentState] = useState<AppState>('landing');

  const handleNavigation = (section: string) => {
    switch (section) {
      case 'landing':
        setCurrentState('landing');
        break;
      case 'dashboard':
        setCurrentState('dashboard');
        break;
      case 'leaderboard':
        setCurrentState('leaderboard');
        break;
      case 'challenges':
        setCurrentState('challenges');
        break;
      case 'resources':
        setCurrentState('resources');
        break;
      default:
        setCurrentState('dashboard');
    }
  };

  const renderCurrentView = () => {
    switch (currentState) {
      case 'landing':
        return (
          <Layout onNavigate={handleNavigation}>
            <LandingPage />
          </Layout>
        );
        
      case 'auth':
        return (
          <Authentication 
            onAuthSuccess={() => setCurrentState('onboarding')}
            onBackToLanding={() => setCurrentState('landing')}
          />
        );
        
      case 'onboarding':
        return (
          <OnboardingWizard 
            onComplete={() => setCurrentState('dashboard')}
          />
        );
        
      case 'dashboard':
        return (
          <Layout onNavigate={handleNavigation}>
            <Dashboard />
          </Layout>
        );
      
      case 'leaderboard':
        return (
          <Layout onNavigate={handleNavigation}>
            <Leaderboard />
          </Layout>
        );
        
      case 'challenges':
        return (
          <Layout onNavigate={handleNavigation}>
            <Challenges />
          </Layout>
        );
        
      case 'resources':
        return (
          <Layout onNavigate={handleNavigation}>
            <Resources />
          </Layout>
        );
        
      default:
        return (
          <Layout onNavigate={handleNavigation}>
            <LandingPage />
          </Layout>
        );
    }
  };

  // Add click handlers to navigation links in the landing page
  React.useEffect(() => {
    const handleNavClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.textContent === 'Start Tracking Free' || target.textContent === 'Get Started Free') {
        e.preventDefault();
        setCurrentState('auth');
      }
    };

    document.addEventListener('click', handleNavClick);
    return () => document.removeEventListener('click', handleNavClick);
  }, []);

  return renderCurrentView();
}