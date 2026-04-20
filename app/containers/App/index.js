import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import Application from "./Application";
import ForgotPassword from "./Pages/auth/ForgotPassword";
import Login from "./Pages/auth/Login";
import SplashScreen from "./shared/SplashScreen";
import TemplateApplication from "../Template";
import ThemeWrapper from "./shared/layouts/ThemeWrapper";

globalThis.__MUI_USE_NEXT_TYPOGRAPHY_VARIANTS__ = true;

function RootAppGate() {
  const location = useLocation();
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = globalThis.setTimeout(() => {
      setShowSplash(false);
    }, 1200);

    return () => {
      globalThis.clearTimeout(timer);
    };
  }, []);

  let content = null;

  if (showSplash) {
    content = <SplashScreen />;
  } else if (location.pathname === "/login") {
    content = isLoggedIn ? <Navigate to="/" replace /> : <Login />;
  } else if (location.pathname === "/forgot-password") {
    content = isLoggedIn ? <Navigate to="/" replace /> : <ForgotPassword />;
  } else {
    content = isLoggedIn ? <Application /> : <Navigate to="/login" replace />;
  }

  return <ThemeWrapper showSettings={false}>{content}</ThemeWrapper>;
}

function App(props) {
  const { history } = props;
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="template/*"
          element={
            <ThemeWrapper>
              <TemplateApplication history={history} />
            </ThemeWrapper>
          }
        />
        <Route path="*" element={<RootAppGate />} />
      </Routes>
    </BrowserRouter>
  );
}

App.propTypes = {
  history: PropTypes.object.isRequired,
};

export default App;
