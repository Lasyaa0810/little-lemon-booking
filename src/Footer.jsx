import React from "react";

const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: "#495E57",
        color: "#fff",
        textAlign: "center",
        padding: "1.5rem 0",
        marginTop: "2rem",
      }}
    >
      <img
        src="/logo.png"
        alt="Little Lemon Logo"
        style={{
          height: "40px",
          width: "40px",
          borderRadius: "50%",
          marginBottom: "0.5rem",
        }}
      />
      <p style={{ fontFamily: "Poppins, sans-serif", fontSize: "0.9rem" }}>
        © {new Date().getFullYear()} Little Lemon. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
