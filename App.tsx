import React, { useState } from 'react';
import { HashRouter, Routes, Route, NavLink, Link, useNavigate, Navigate } from 'react-router-dom';
import { StartupSubmissionForm } from './components/StartupSubmissionForm';
import { InvestorPortal } from './components/InvestorPortal';
import { LandingPage } from './components/LandingPage';
import { LoginPage } from './components/LoginPage';
import type { StartupSubmission } from './types';
import { LogoIcon } from './components/icons';

const AppContent: React.FC = () => {
  const [submissions, setSubmissions] = useState<StartupSubmission[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  const handleStartupSubmit = (newSubmission: StartupSubmission) => {
    setSubmissions(prevSubmissions => [...prevSubmissions, newSubmission]);
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    navigate('/investor');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate('/');
  };

  const Header = () => (
    <header className="bg-slate-900/80 backdrop-blur-md shadow-sm sticky top-0 z-40">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <NavLink to="/" className="flex-shrink-0 flex items-center gap-2">
              <LogoIcon className="h-8 w-auto text-indigo-500" />
              <span className="text-xl font-bold text-slate-100 tracking-tight">VLX AI Analyst</span>
            </NavLink>
          </div>
          <div className="flex items-center space-x-4">
            <Link
              to="/#features"
              className="px-3 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              Features
            </Link>
            {isLoggedIn ? (
              <>
                <NavLink
                  to="/investor"
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive ? 'text-indigo-400' : 'text-slate-300 hover:text-white'
                    }`
                  }
                >
                  Investor Portal
                </NavLink>
                <button
                  onClick={handleLogout}
                  className="px-3 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-white transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive ? 'text-indigo-400' : 'text-slate-300 hover:text-white'
                  }`
                }
              >
                Investor Login
              </NavLink>
            )}
            <Link
              to="/submit"
              className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
            >
              Submit Pitch
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );

  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/submit" element={<StartupSubmissionForm onSubmit={handleStartupSubmit} />} />
          <Route path="/login" element={<LoginPage onLoginSuccess={handleLoginSuccess} />} />
          <Route 
            path="/investor" 
            element={
              isLoggedIn ? (
                <InvestorPortal submissions={submissions} />
              ) : (
                <Navigate to="/login" replace />
              )
            } 
          />
        </Routes>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
};

export default App;