import { useState } from "react";
import Register from "./Components/register";
import Login from "./Components/login";
import Home from "./Components/Homepage";
import './App.css';
import './Components/register.css';



export default function App() {
  const [page, setPage] = useState("register");
  const [registeredUser, setRegisteredUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleRegister = (userData) => {
    setRegisteredUser(userData);
    alert("Registration successful! Please login.");
    setPage("login");
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setPage("home");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setPage("login");
  };

  if (page === "register") {
    return (
      <Register
        onRegister={handleRegister}
        goToLogin={() => setPage("login")}
      />
    );
  }

  if (page === "login") {
    return (
      <Login
        registeredUser={registeredUser}
        onLogin={handleLogin}
        goToRegister={() => setPage("register")}
      />
    );
  }

  if (page === "home" && isLoggedIn) {
    return (
      <Home user={registeredUser} logout={handleLogout} />
    );
  }

  return null;
}