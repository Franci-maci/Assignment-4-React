import React from "react";

const NavBar = ({ links, title, brandColor }) => {
  return (
    <nav style={{ backgroundColor: brandColor, padding: "1rem" }}>
      <div className="nav-container">
        <h1 style={{ color: "white", margin: 0 }}>{title}</h1>
        <ul
          style={{
            listStyle: "none",
            display: "flex",
            gap: "1rem",
            margin: 0,
            padding: 0,
          }}
        >
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                style={{
                  color: "white",
                  textDecoration: "none",
                  padding: "0.5rem",
                }}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default NavBar;
