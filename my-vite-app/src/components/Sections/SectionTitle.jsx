import React from "react";

const SectionTitle = ({ title, subtitle }) => {
  return (
    <div style={{ marginBottom: "20px" }}>
      {subtitle && (
        <p style={{ color: "red", fontWeight: "bold" }}>
          {subtitle}
        </p>
      )}
      <h2 style={{ fontSize: "24px", fontWeight: "600" }}>
        {title}
      </h2>
    </div>
  );
};

export default SectionTitle;
