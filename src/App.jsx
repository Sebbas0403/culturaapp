import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ReservationProvider } from "./context/ReservationContext";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import ReservePage from "./pages/ReservePage";
import ReservationDetailPage from "./pages/ReservationDetailPage";

function PrivateRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ReservationProvider>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<PrivateRoute><DashboardPage /></PrivateRoute>} />
            <Route path="/reserve" element={<PrivateRoute><ReservePage /></PrivateRoute>} />
            <Route path="/reservation/:id" element={<PrivateRoute><ReservationDetailPage /></PrivateRoute>} />
            <Route path="*" element={<div style={{padding:20}}>404 - Not Found</div>} />
          </Routes>
        </ReservationProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
