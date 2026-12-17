import { useState } from "react";
import { registerUser } from "../service/authService";
import { useNavigate } from "react-router-dom";

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const PHONE_REGEX = /^[0-9]{10}$/;
const MIN_PASSWORD_LENGTH = 8;

// Returns an error message string, or null if the form is valid.
const validateSignup = ({ fullName, identifier, password, confirmPassword }) => {
  if (!fullName.trim() || !identifier.trim() || !password || !confirmPassword) {
    return "Please fill in all fields";
  }

  const id = identifier.trim();
  if (!EMAIL_REGEX.test(id) && !PHONE_REGEX.test(id)) {
    return "Enter a valid email or a 10-digit phone number";
  }

  if (password.length < MIN_PASSWORD_LENGTH) {
    return `Password must be at least ${MIN_PASSWORD_LENGTH} characters`;
  }

  if (password !== confirmPassword) {
    return "Passwords do not match";
  }

  return null;
};

export const useSignup = (setToast) => {
  const [formData, setFormData] = useState({
    fullName: "",
    identifier: "",
    password: "",
    confirmPassword: "",
    role: "patient",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Update form state (input ids must match the formData keys)
  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  // Accepts "Patient" / "Doctor" from the role toggle; stores lowercase
  const handleRoleChange = (roleValue) => {
    setFormData((prev) => ({
      ...prev,
      role: String(roleValue || "").toLowerCase(),
    }));
  };

  // Submit signup form
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return; // block double submits

    const validationError = validateSignup(formData);
    if (validationError) {
      setToast({ type: "error", message: validationError });
      return;
    }

    setLoading(true);
    try {
      // confirmPassword is only for the client-side check; don't send it
      const { confirmPassword, ...payload } = formData;
      const response = await registerUser({
        ...payload,
        fullName: payload.fullName.trim(),
        identifier: payload.identifier.trim(),
      });

      setToast({ type: "success", message: response.message });

      // Redirect after signup
      navigate("/login");
    } catch (error) {
      setToast({
        type: "error",
        message: error.error || error.message || "Signup failed",
      });
    } finally {
      setLoading(false);
    }
  };

  return { formData, handleChange, handleRoleChange, handleSubmit, loading };
};
