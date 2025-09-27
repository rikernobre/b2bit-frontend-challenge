import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/api";
import axios from "axios";

const formStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
};

const inputGroupStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  textAlign: "left",
};

const labelStyle: React.CSSProperties = {
  fontWeight: "bold",
  color: "#333",
  marginBottom: "10px",
  fontSize: "1.2rem",
};

const inputStyle: React.CSSProperties = {
  padding: "14px 20px",
  borderRadius: "10px",
  border: "none",
  backgroundColor: "#f5f5f5",
  fontSize: "1rem",
  color: "#333",
};

const buttonStyle: React.CSSProperties = {
  padding: "14px 20px",
  borderRadius: "10px",
  border: "none",
  background: "#02274F",
  color: "white",
  fontSize: "1.1rem",
  fontWeight: "bold",
  cursor: "pointer",
  marginTop: "1.5rem",
};

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    try {
      const response = await login(email, password);
      localStorage.setItem("auth_token", response.data.tokens.access);
      navigate("/profile");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setError(
          error.response?.data?.message ||
            "E-mail ou senha inválidos. Tente novamente."
        );
      } else {
        setError("Ocorreu um erro inesperado. Tente mais tarde.");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <div style={inputGroupStyle}>
        <p style={labelStyle}>E-mail</p>
        <input
          type="email"
          placeholder="@gmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
          required
        />
      </div>

      <div style={inputGroupStyle}>
        <p style={labelStyle}>Password</p>
        <input
          type="password"
          placeholder="******************"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
          required
        />
      </div>

      <button type="submit" style={buttonStyle}>
        Sign In
      </button>
    </form>
  );
}

export default LoginForm;
