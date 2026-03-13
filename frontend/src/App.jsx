import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import UserList from './pages/UserList';
import CategoryList from './pages/CategoryList';
import AdminUserList from './pages/AdminUserList';
import AdminCategoryList from './pages/AdminCategoryList';
import AdminTrash from './pages/AdminTrash';
import { authService } from './services/api';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if user is already logged in
    const token = authService.getToken();
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  return (
    <Router>
      <div className="app">
        <Navbar isAuthenticated={isAuthenticated} onLogout={handleLogout} />
        
        <main className="main-content">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login onLoginSuccess={handleLoginSuccess} />} />
            <Route path="/users" element={<UserList isAuthenticated={isAuthenticated} />} />
            <Route path="/categories" element={<CategoryList isAuthenticated={isAuthenticated} />} />

            {/* Protected Routes */}
            <Route
              path="/admin/users"
              element={
                <ProtectedRoute>
                  <AdminUserList />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/categories"
              element={
                <ProtectedRoute>
                  <AdminCategoryList />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/trash"
              element={
                <ProtectedRoute>
                  <AdminTrash />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>

        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
      </div>
    </Router>
  );
}

export default App;
