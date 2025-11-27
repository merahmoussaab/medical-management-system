import React from "react";
import "../main.css";
import { FaArrowLeft, FaSave } from "react-icons/fa";

export const SubmitButton = ({ text = "Submit", onClick, type = "button" }) => (
  <button className="btn btn-submit" type={type} onClick={onClick}>
    {text}
  </button>
);

export const CancelButton = ({ text = "Cancel", onClick, type = "button" }) => (
  <button className="btn btn-cancel" type={type} onClick={onClick}>
    {text}
  </button>
);

export const LogoutButton = ({ text = "Logout", onClick, type = "button" }) => (
  <button className="btn btn-logout" type={type} onClick={onClick}>
    {text}
  </button>
);

export const BackButton = ({ text = "Back", onClick, type = "button" }) => (
  <button className="btn btn-back" type={type} onClick={onClick}>
    <FaArrowLeft style={{ marginRight: "6px" }} />
    {text}
  </button>
);

export const SaveButton = ({ text = "Save Changes", onClick, type = "button" }) => (
  <button className="btn btn-save" type={type} onClick={onClick}>
    <FaSave style={{ marginRight: "6px" }} />
    {text}
  </button>
);

export const EditButton = ({ text = "Edit", onClick, type = "button" }) => (
  <button className="btn btn-edit" type={type} onClick={onClick}>
    {text}
  </button>
);

export const UnlinkButton = ({ text = "Unlink", onClick, type = "button" }) => (
  <button className="btn btn-unlink" type={type} onClick={onClick}>
    {text}
  </button>
);
export const LinkButton = ({ text = "Link", onClick, type = "button" }) => (
  <button className="btn btn-link" type={type} onClick={onClick}>
    {text}
  </button>
);

