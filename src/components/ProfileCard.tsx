import React from "react";
import { ProfileData } from "../models/ProfileData";

const cardStyle: React.CSSProperties = {
  background: "#ffffff",
  padding: "40px 30px",
  borderRadius: "20px",
  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.1)",
  display: "flex",
  flexDirection: "column",
  gap: "1.5rem",
};

const avatarContainerStyle: React.CSSProperties = {
  textAlign: "center",
  marginBottom: "1rem",
};

const avatarStyle: React.CSSProperties = {
  display: "block",
  marginLeft: "auto",
  marginRight: "auto",
  width: "90px",
  height: "90px",
  borderRadius: "10px",
  objectFit: "cover",
};

const fieldGroupStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  textAlign: "left",
  gap: "8px",
};

const fieldLabelStyle: React.CSSProperties = {
  color: "#333",
  fontSize: "1.1rem",
  margin: 0,
};

const valueDisplayStyle: React.CSSProperties = {
  padding: "14px 15px",
  borderRadius: "8px",
  backgroundColor: "#f5f5f5",
  fontSize: "1rem",
  color: "#333",
  border: "none",
};

function ProfileCard({ profile }: { profile: ProfileData }) {
  return (
    <div style={cardStyle}>
      <div style={avatarContainerStyle}>
        <p>Profile picture</p>
        <img src={profile.avatar} alt="Avatar do Usuário" style={avatarStyle} />
      </div>

      <div style={fieldGroupStyle}>
        <p style={fieldLabelStyle}>
          Your <strong>Nome</strong>
        </p>
        <div style={valueDisplayStyle}>{profile.getFullName()}</div>
      </div>

      <div style={fieldGroupStyle}>
        <p style={fieldLabelStyle}>
          Your <strong>E-mail</strong>
        </p>
        <div style={valueDisplayStyle}>{profile.email}</div>
      </div>
    </div>
  );
}

export default ProfileCard;
