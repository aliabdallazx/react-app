import React from "react";
import Button from "./Button";

function Card({ title, description, buttonText }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{description}</p>
      <Button text={buttonText} />
    </div>
  );
}

export default Card;
