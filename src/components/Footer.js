import React from "react";

const Footer = ({ companyName, year, socialLinks }) => {
  return (
    <footer
      style={{
        backgroundColor: "#343a40",
        color: "white",
        padding: "2rem",
        textAlign: "center",
        marginTop: "auto",
      }}
    >
      <div className="footer-content">
        <p>
          &copy; {year} {companyName}. All rights reserved.
        </p>
        <div className="social-links" style={{ marginTop: "1rem" }}>
          <span>Follow us on: </span>
          {socialLinks.map((platform, index) => (
            <span key={index} style={{ margin: "0 0.5rem" }}>
              <a
                href={`#${platform.toLowerCase()}`}
                style={{ color: "#adb5bd", textDecoration: "none" }}
              >
                {platform}
              </a>
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
