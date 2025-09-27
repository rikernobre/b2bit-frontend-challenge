import LoginForm from "../components/LoginForm";
import LogoImage from "../assets/Logo.png";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const containerStyle = {
  background: "white",
  padding: "40px 30px",
  borderRadius: "12px",
  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.1)",
};

const logoStyle = {
  display: "block",
  marginLeft: "auto",
  marginRight: "auto",
  width: "280px",
  marginBottom: "30px",
};

function Login() {
  const navigate = useNavigate();
  useEffect(() => {
    const isAuthenticated = localStorage.getItem("auth_token");
    if (isAuthenticated) {
      navigate("/profile");
    }
  }, [navigate]);

  return (
    <div style={containerStyle}>
      <img src={LogoImage} alt="Logo da empresa" style={logoStyle} />
      <LoginForm />
    </div>
  );
}

export default Login;
