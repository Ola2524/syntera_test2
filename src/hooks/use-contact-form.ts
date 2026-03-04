"use client";

import { useState } from "react";

interface ContactFormState {
  name: string;
  email: string;
  message: string;
  emailError: string;
  emailSent: boolean;
}

interface ContactFormActions {
  setName: (value: string) => void;
  setEmail: (value: string) => void;
  setMessage: (value: string) => void;
  clearError: () => void;
  handleSubmit: () => boolean;
  reset: () => void;
}

export function useContactForm(): [ContactFormState, ContactFormActions] {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [emailError, setEmailError] = useState("");
  const [emailSent, setEmailSent] = useState(false);

  const clearError = () => setEmailError("");

  const handleSubmit = () => {
    if (!email.includes("@") || !email.includes(".")) {
      setEmailError("Please enter a valid email address.");
      return false;
    }
    if (message.trim().length < 10) {
      setEmailError("Message must be at least 10 characters.");
      return false;
    }
    setEmailError("");
    setEmailSent(true);
    setEmail("");
    setMessage("");
    setName("");
    return true;
  };

  const reset = () => {
    setEmailSent(false);
    setEmailError("");
  };

  return [
    { name, email, message, emailError, emailSent },
    { setName, setEmail, setMessage, clearError, handleSubmit, reset },
  ];
}

