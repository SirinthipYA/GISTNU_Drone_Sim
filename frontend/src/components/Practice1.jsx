import React from "react";
import "./Practice1.css";


export default function Practice1({ image, title, description }) {
  return (
    <div className="practice1-card">
      <img src={image} alt={title} className="icon-image" />
      <h3 className="title">{title}</h3>
      <p className="desc">{description}</p>
    </div>
  );
}
