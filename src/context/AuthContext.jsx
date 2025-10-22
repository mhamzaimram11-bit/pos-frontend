import React from "react";
import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    localStorage.getItem("user")
      ? JSON.parse(localStorage.getItem("user"))
      : null
  );
  const [token, setToken] = useState(localStorage.getItem("token"));
  const navigate = useNavigate();

  const login = async (email, password) => {
    const res = await axios.post("http://localhost:3001/auth/login", {
      email,
      password,
    });

    const { data, token } = res.data;

    const currentUser = {
      id: data.id,
      email: data.email,
      name: data.name,
      date: data.date,
      profileImage: data.profileImage || null,
    };

    setUser(currentUser);
    setToken(token);

    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(currentUser));

    return { user: currentUser, token };
  };

  const register = async (name, email, password) => {
    await axios.post("http://localhost:3001/auth/signup", {
      name,
      email,
      password,
    });
     await login( email, password);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
