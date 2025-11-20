import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/Auth/PrivateRoute';

// Pages
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import TutorialsPage from './pages/TutorialsPage';
import TutorialDetailPage from './pages/TutorialDetailPage';
// import QuizzesPage from './pages/QuizzesPage';
// import QuizDetailPage from './pages/QuizDetailPage';

// CISO Only (commented out until we build them)
// import UsersPage from './pages/UsersPage';
// import CreateCampaignPage from './pages/CreateCampaignPage';
// import CampaignsPage from './pages/CampaignsPage';
// import StatisticsPage from './pages/StatisticsPage';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<LoginPage />} />
          
          {/* Protected Routes - All Users */}
          <Route 
            path="/dashboard" 
            element={
              <PrivateRoute>
                <DashboardPage />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/tutorials" 
            element={
              <PrivateRoute>
                <TutorialsPage />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/tutorials/:id" 
            element={
              <PrivateRoute>
                <TutorialDetailPage />
              </PrivateRoute>
            } 
          />
          
          {/* TODO: Uncomment when QuizzesPage is built
          <Route 
            path="/quizzes" 
            element={
              <PrivateRoute>
                <QuizzesPage />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/quizzes/:id" 
            element={
              <PrivateRoute>
                <QuizDetailPage />
              </PrivateRoute>
            } 
          />
          */}
          
          {/* TODO: Uncomment when CISO pages are built
          <Route 
            path="/users" 
            element={
              <PrivateRoute requireCISO>
                <UsersPage />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/campaigns/new" 
            element={
              <PrivateRoute requireCISO>
                <CreateCampaignPage />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/campaigns" 
            element={
              <PrivateRoute requireCISO>
                <CampaignsPage />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/statistics" 
            element={
              <PrivateRoute requireCISO>
                <StatisticsPage />
              </PrivateRoute>
            } 
          />
          */}
          
          {/* Default Redirect */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;