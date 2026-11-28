"use client";

import React, { useState } from "react";
import { Input } from "./ui/Input";
import { Checkbox } from "./ui/Checkbox";
import { Button } from "./ui/Button";
import { Alert } from "./ui/Alert";
import {
  LoginFormData,
  ValidationErrors,
  validateLoginForm,
} from "../utils/validation";

export interface LoginFormProps {
  /** Main title of the login card */
  title?: string;
  /** Subtitle or introductory description */
  subtitle?: string;
  /** Label for the email/username field */
  identifierLabel?: string;
  /** Placeholder for the email/username field */
  identifierPlaceholder?: string;
  /** Label for the password field */
  passwordLabel?: string;
  /** Placeholder for the password field */
  passwordPlaceholder?: string;
  /** Label for the remember-me checkbox */
  rememberMeLabel?: string;
  /** Submit button text */
  submitButtonText?: string;
  /** Text for the forgot password link */
  forgotPasswordText?: string;
  /** Forgot password click handler */
  onForgotPassword?: () => void;
  /** Forgot password link URL (if not using callback) */
  forgotPasswordHref?: string;
  /** Text before registration link */
  registerText?: string;
  /** Text for the registration link */
  registerLinkText?: string;
  /** Registration click handler */
  onRegister?: () => void;
  /** Registration link URL (if not using callback) */
  registerHref?: string;
  /** Initial values to prefill form */
  initialValues?: Partial<LoginFormData>;
  /** Whether to allow usernames in addition to emails */
  allowUsername?: boolean;
  /** Minimum password length */
  minPasswordLength?: number;
  /** Async or sync submit handler called on valid submission */
  onSubmit: (
    data: LoginFormData
  ) => Promise<{ success: boolean; message?: string } | void> | void;
  /** Optional custom container class name */
  className?: string;
  /** Optional brand / logo element displayed above title */
  logo?: React.ReactNode;
}

export default function LoginForm({
  title = "Welcome back",
  subtitle = "Enter your credentials to access your account",
  identifierLabel = "Email or Username",
  identifierPlaceholder = "name@company.com or username",
  passwordLabel = "Password",
  passwordPlaceholder = "••••••••",
  rememberMeLabel = "Remember me",
  submitButtonText = "Sign in",
  forgotPasswordText = "Forgot password?",
  onForgotPassword,
  forgotPasswordHref = "#",
  registerText = "Don't have an account?",
  registerLinkText = "Create an account",
  onRegister,
  registerHref = "#",
  initialValues,
  allowUsername = true,
  minPasswordLength = 6,
  onSubmit,
  className = "",
  logo,
}: LoginFormProps) {
  // Form values state
  const [formData, setFormData] = useState<LoginFormData>({
    identifier: initialValues?.identifier || "",
    password: initialValues?.password || "",
    rememberMe: initialValues?.rememberMe || false,
  });

  // Validation errors per field
  const [errors, setErrors] = useState<ValidationErrors>({});

  // UI status states
  const [isLoading, setIsLoading] = useState(false);
  const [loginStatus, setLoginStatus] = useState<"idle" | "success" | "error">("idle");
  const [feedbackMessage, setFeedbackMessage] = useState<string>("");

  // Handle input changes and clear relevant field errors on type
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === "checkbox" ? checked : value;

    setFormData((prev) => ({
      ...prev,
      [name]: fieldValue,
    }));

    if (errors[name as keyof ValidationErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }

    if (loginStatus !== "idle") {
      setLoginStatus("idle");
      setFeedbackMessage("");
    }
  };

  // Form submission handler
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // 1. Validate frontend requirements
    const validation = validateLoginForm(formData, {
      allowUsername,
      minPasswordLength,
    });

    if (!validation.isValid) {
      setErrors(validation.errors);
      setLoginStatus("error");
      setFeedbackMessage("Please resolve the highlighted errors before submitting.");
      return;
    }

    // 2. Clear errors and trigger loading state
    setErrors({});
    setIsLoading(true);
    setLoginStatus("idle");
    setFeedbackMessage("");

    try {
      const result = await onSubmit(formData);

      // If callback returns an explicit object
      if (result && typeof result === "object" && "success" in result) {
        if (result.success) {
          setLoginStatus("success");
          setFeedbackMessage(result.message || "Logged in successfully! Redirecting...");
        } else {
          setLoginStatus("error");
          setFeedbackMessage(result.message || "Invalid credentials. Please try again.");
        }
      } else {
        // Successful submission by default if no exception was thrown
        setLoginStatus("success");
        setFeedbackMessage("Signed in successfully!");
      }
    } catch (err: unknown) {
      setLoginStatus("error");
      const errorMsg =
        err instanceof Error
          ? err.message
          : "An unexpected error occurred during login. Please try again.";
      setFeedbackMessage(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className={`w-full max-w-md mx-auto bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none p-6 sm:p-8 transition-all duration-200 ${className}`}
    >
      {/* Brand logo if provided */}
      {logo && <div className="mb-6 flex justify-center">{logo}</div>}

      {/* Header section */}
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            {subtitle}
          </p>
        )}
      </div>

      {/* Status Alert Banner */}
      {loginStatus !== "idle" && feedbackMessage && (
        <div className="mb-5">
          <Alert
            type={loginStatus === "success" ? "success" : "error"}
            title={loginStatus === "success" ? "Success" : "Authentication Failed"}
            message={feedbackMessage}
            onClose={() => setLoginStatus("idle")}
          />
        </div>
      )}

      {/* Login Form */}
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Email or Username input */}
        <Input
          label={identifierLabel}
          name="identifier"
          type="text"
          value={formData.identifier}
          onChange={handleChange}
          placeholder={identifierPlaceholder}
          error={errors.identifier}
          disabled={isLoading}
          required
          autoComplete="username"
          leftIcon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          }
        />

        {/* Password input with built-in show/hide option */}
        <Input
          label={passwordLabel}
          name="password"
          type="password"
          showPasswordToggle
          value={formData.password}
          onChange={handleChange}
          placeholder={passwordPlaceholder}
          error={errors.password}
          disabled={isLoading}
          required
          autoComplete="current-password"
          leftIcon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          }
        />

        {/* Remember me & Forgot password row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 pb-1">
          <Checkbox
            name="rememberMe"
            label={rememberMeLabel}
            checked={formData.rememberMe}
            onChange={handleChange}
            disabled={isLoading}
          />

          <div>
            {onForgotPassword ? (
              <button
                type="button"
                onClick={onForgotPassword}
                disabled={isLoading}
                className="text-xs sm:text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 hover:underline transition-colors focus:outline-none"
              >
                {forgotPasswordText}
              </button>
            ) : (
              <a
                href={forgotPasswordHref}
                className="text-xs sm:text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 hover:underline transition-colors focus:outline-none"
              >
                {forgotPasswordText}
              </a>
            )}
          </div>
        </div>

        {/* Submit button with loading state */}
        <Button
          type="submit"
          variant="primary"
          size="md"
          className="w-full mt-2"
          isLoading={isLoading}
          loadingText="Authenticating..."
          disabled={isLoading}
        >
          {submitButtonText}
        </Button>
      </form>

      {/* Registration link footer */}
      <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 text-center">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {registerText}{" "}
          {onRegister ? (
            <button
              type="button"
              onClick={onRegister}
              disabled={isLoading}
              className="font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 hover:underline transition-colors focus:outline-none"
            >
              {registerLinkText}
            </button>
          ) : (
            <a
              href={registerHref}
              className="font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 hover:underline transition-colors focus:outline-none"
            >
              {registerLinkText}
            </a>
          )}
        </p>
      </div>
    </div>
  );
}
