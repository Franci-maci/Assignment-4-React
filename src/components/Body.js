import React from "react";

const Body = ({ content, onContentUpdate, welcomeMessage }) => {
  const handleToggleFeature = (id) => {
    const updatedContent = content.map((item) =>
      item.id === id ? { ...item, featured: !item.featured } : item
    );
    onContentUpdate(updatedContent);
  };

  return (
    <main style={{ padding: "2rem", minHeight: "60vh" }}>
      <h2>{welcomeMessage}</h2>

      <div className="content-grid">
        {content.map((item) => (
          <div
            key={item.id}
            style={{
              border: item.featured ? "2px solid gold" : "1px solid #ddd",
              padding: "1rem",
              margin: "1rem 0",
              borderRadius: "8px",
              backgroundColor: item.featured ? "#fff9c4" : "white",
            }}
          >
            <h3>{item.title}</h3>
            <p>{item.content}</p>
            {item.featured && (
              <div
                style={{
                  marginTop: "1rem",
                  fontStyle: "italic",
                  color: "#666",
                }}
              >
                ⭐ This is a featured post! Check out this extra content that
                only shows when featured.
              </div>
            )}
            <button
              onClick={() => handleToggleFeature(item.id)}
              style={{
                backgroundColor: item.featured ? "#ffc107" : "#6c757d",
                color: "white",
                border: "none",
                padding: "0.5rem 1rem",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              {item.featured ? "Unfeature" : "Feature"}
            </button>
          </div>
        ))}
      </div>
    </main>
  );
};

export default Body;
