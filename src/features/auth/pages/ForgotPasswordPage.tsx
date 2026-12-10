


import { useState } from "react";
import { Link } from "react-router-dom";
import {  ArrowLeft, CheckCircle } from "lucide-react";

import AuthLayout from "../components/AuthLayout";
import AuthInput from "../components/AuthInput";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim()) return;

    // Later, we will connect this to the backend.
    setSubmitted(true);
  };

  return (
    <AuthLayout
      title="Forgot Password?"
      subtitle="Enter your email address to reset your password."
    >
      {submitted ? (
        <div className="rounded-xl border border-gray-200 bg-white p-8 text-center shadow-sm">
          <CheckCircle className="mx-auto mb-4 text-green-600" size={48} />

          <h3 className="text-xl font-semibold text-gray-900">
            Request Submitted
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            If an account exists with this email, you will receive password
            reset instructions.
          </p>

          <Link
            to="/login"
            className="mt-6 inline-block font-semibold text-blue-700 hover:underline"
          >
            Back to Login
          </Link>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
        >
          <AuthInput
            label="Email Address"
            name="email"
            type="email"
            placeholder="Enter your registered email"
            value={email}
            onChange={setEmail}
          />

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-700 py-3 font-semibold text-white transition hover:bg-blue-800"
          >
            Send Reset Instructions
          </button>

          <Link
            to="/login"
            className="flex items-center justify-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-700"
          >
            <ArrowLeft size={16} />
            Back to Login
          </Link>
        </form>
      )}
    </AuthLayout>
  );
}
