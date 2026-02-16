
import React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ElectionsPage from './pages/ElectionsPage';
import TextsPage from './pages/TextsPage';
import RegistrationPage from './pages/RegistrationPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminEditorPage from './pages/AdminEditorPage';
import ProtectedRoute from './components/ProtectedRoute';
import ArticlesPage from './pages/ArticlesPage';
import ArticleDetailPage from './pages/ArticleDetailPage';
import ConventionsPage from './pages/ConventionsPage';
import GalleryPage from './pages/GalleryPage';
import MemberLoginPage from './pages/MemberLoginPage';
import MemberDashboardPage from './pages/MemberDashboardPage';
import ScannerPage from './pages/ScannerPage';
import MemberProtectedRoute from './components/MemberProtectedRoute';
import ChatPage from './pages/ChatPage';
import FloatingChat from './components/FloatingChat';
import WebmailPage from './pages/WebmailPage';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  return (
    <ReactRouterDOM.HashRouter>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <ReactRouterDOM.Routes>
            <ReactRouterDOM.Route path="/" element={<HomePage />} />
            <ReactRouterDOM.Route path="/about" element={<AboutPage />} />
            <ReactRouterDOM.Route path="/elections" element={<ElectionsPage />} />
            <ReactRouterDOM.Route path="/texts/:section" element={<TextsPage />} />
            <ReactRouterDOM.Route path="/articles" element={<ArticlesPage />} />
            <ReactRouterDOM.Route path="/articles/:articleId" element={<ArticleDetailPage />} />
            <ReactRouterDOM.Route path="/conventions" element={<ConventionsPage />} />
            <ReactRouterDOM.Route path="/gallery" element={<GalleryPage />} />
            <ReactRouterDOM.Route path="/register" element={<RegistrationPage />} />
            <ReactRouterDOM.Route path="/admin" element={<AdminLoginPage />} />
            <ReactRouterDOM.Route path="/login" element={<MemberLoginPage />} />
            <ReactRouterDOM.Route path="/scan" element={<ScannerPage />} />
            
            <ReactRouterDOM.Route path="/webmail" element={<WebmailPage />} />

            <ReactRouterDOM.Route 
              path="/tickets" 
              element={
                <MemberProtectedRoute>
                  <MemberDashboardPage />
                </MemberProtectedRoute>
              } 
            />
             <ReactRouterDOM.Route 
              path="/chat" 
              element={
                <MemberProtectedRoute>
                  <ChatPage />
                </MemberProtectedRoute>
              } 
            />
            <ReactRouterDOM.Route 
              path="/admin/dashboard" 
              element={
                <ProtectedRoute>
                  <AdminDashboardPage />
                </ProtectedRoute>
              } 
            />
            <ReactRouterDOM.Route 
              path="/admin/editor" 
              element={
                <ProtectedRoute>
                  <AdminEditorPage />
                </ProtectedRoute>
              } 
            />
          </ReactRouterDOM.Routes>
        </main>
        
        <div className="hidden lg:block">
          <Footer />
        </div>

        {/* Global Components */}
        <BottomNav />
        <FloatingChat />
      </div>
    </ReactRouterDOM.HashRouter>
  );
};

export default App;
