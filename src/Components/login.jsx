
import { useState } from "react";
import './login.css';

export default function Login({ registeredUser, onLogin, goToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      registeredUser &&
      email === registeredUser.email &&
      password === registeredUser.password
    ) {
      onLogin();
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="login-container">
          <div className="login-card">
            <form
              onSubmit={handleSubmit}
              className="login-form">
                
              <h2 className="login-title">Login</h2>

              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full mb-3 px-3 py-2 border rounded-lg"
                br
              />

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full mb-4 px-3 py-2 border rounded-lg"
                br
              />

              <button
                type="submit"
                className="login-btn"
              >
                Sign In
                <br />
              </button>

              <p className="login-link">
                Don't have an account?{" "}
                <span
                  onClick={goToRegister}
                  className="text-blue-600 cursor-pointer"
                >
                  Register
                </span>
              </p>
            </form>
          </div>
    </div>
  );
}
