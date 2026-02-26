// import './App.css'
import { useContext, useEffect } from "react"
import { AuthContext } from "react-oauth2-code-pkce"
import { useDispatch, useSelector } from "react-redux";
import { BrowserRouter as Router, Navigate, Route, Routes } from "react-router"
import { setCredentials } from "./store/authSlice";
import LoginPage from "./components/LoginPage";
import HomePage from "./components/HomePage";
import ActivityDetail from "./components/ActivityDetail";

// Protected Route Component
const ProtectedRoute = ({ children, isAuthenticated }) => {
  return isAuthenticated ? children : <Navigate to="/" replace />;
};

function App() {
  const { token, tokenData } = useContext(AuthContext);
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => !!state.auth.token);

  useEffect(() => {
    if (token && tokenData) {
      dispatch(setCredentials({ token, user: tokenData }));
    }
  }, [token, tokenData, dispatch]);

  return (
    <Router>
      <Routes>
        {/* Login Route - shown only when not authenticated */}
        <Route 
          path="/" 
          element={
            isAuthenticated ? (
              <Navigate to="/activities" replace />
            ) : (
              <LoginPage />
            )
          } 
        />

        {/* Protected Routes - shown only when authenticated */}
        <Route
          path="/activities"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <HomePage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/activities/:id"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <ActivityDetail />
            </ProtectedRoute>
          }
        />

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default App
