import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

// Axios Config
axios.defaults.baseURL = "http://localhost:5000";
axios.defaults.withCredentials = true;

const AdminAuthContext = createContext();

export const AdminAuthProvider = ({ children }) => {
  const [adminUser, setAdminUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Check Login Status
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await axios.get("/api/auth/me");

        if (res.data.user) {
          setAdminUser(res.data.user);
          setIsAuthenticated(true);
        }
      } catch (err) {
        setAdminUser(null);
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  // Login
  const loginAdmin = async (email, password) => {
    try {
      const res = await axios.post("/api/auth/login", {
        email,
        password,
      });

      if (res.data.user) {
        setAdminUser(res.data.user);
        setIsAuthenticated(true);

        return {
          success: true,
        };
      }

      return {
        success: false,
        message: "Login Failed",
      };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message || "Invalid email or password",
      };
    }
  };

  // Logout
  const logoutAdmin = async () => {
    try {
      await axios.post("/api/auth/logout");
    } catch (err) {}

    setAdminUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AdminAuthContext.Provider
      value={{
        adminUser,
        isAuthenticated,
        loading,
        loginAdmin,
        logoutAdmin,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => useContext(AdminAuthContext);

export default AdminAuthContext;