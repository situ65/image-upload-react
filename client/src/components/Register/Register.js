 import React, { useState } from "react";
import "./Register.css";

const Register = ({ setUser }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    if (!name || !email || !password) return;

    setUser({
      name,
      email,
    });
  };

   return (
  <div className="register-container">
    <h2>Register</h2>

    <input
      type="text"
      placeholder="Name"
      onChange={(e) => setName(e.target.value)}
    />

    <input
      type="email"
      placeholder="Email"
      onChange={(e) => setEmail(e.target.value)}
    />

    <input
      type="password"
      placeholder="Password"
      onChange={(e) => setPassword(e.target.value)}
    />

    <button onClick={handleRegister}>Register</button>
  </div>
);
};

export default Register;