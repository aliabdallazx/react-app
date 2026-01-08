import React from "react";
import Button from "./Button";

function User({ name, email, role }) {
  return (
    <div className="user">
      <h3>{name}</h3>
      <p>{email}</p>
      <p>{role}</p>
      <Button text="View Profile" />
    </div>
  );
}

export default User;
