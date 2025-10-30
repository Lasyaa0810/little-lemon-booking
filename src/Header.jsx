import React from "react";

const Header = () => {
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "1rem 2rem",
        backgroundColor: "#fef7e2",
        borderBottom: "2px solid #f4ce14",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <img
          src="/logo.png"
          alt="Little Lemon Logo"
          style={{ height: "50px", width: "50px", borderRadius: "50%" }}
        />
        <h1 style={{ color: "#495E57", fontFamily: "Poppins, sans-serif" }}>
          Little Lemon
        </h1>
      </div>
      <nav>
        <ul
          style={{
            listStyle: "none",
            display: "flex",
            gap: "1.5rem",
            margin: 0,
          }}
        >
          <li><a href="#" style={{ textDecoration: "none", color: "#495E57" }}>Home</a></li>
          <li><a href="#" style={{ textDecoration: "none", color: "#495E57" }}>Menu</a></li>
          <li><a href="#" style={{ textDecoration: "none", color: "#495E57" }}>Reserve</a></li>
          <li><a href="#" style={{ textDecoration: "none", color: "#495E57" }}>Contact</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
