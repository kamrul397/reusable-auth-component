"use client";

import React, { useState } from "react";
import LoginForm from "@/components/LoginForm";
import { LoginFormData } from "@/utils/validation";

export default function LoginDemo() {
  const [activeTab, setActiveTab] = useState<"standard" | "custom">("standard");
  const [lastSubmittedData, setLastSubmittedData] = useState<LoginFormData | null>(null);
  const [modalMessage, setModalMessage] = useState<string | null>(null);

  // Simulated authentication service (no real backend needed per requirements)
  const handleAuthenticate = async (data: LoginFormData) => {
    // Artificial 1.2s delay to showcase loading states & disabled button
    await new Promise((resolve) => setTimeout(resolve, 1200));

    // Save for debug display
    setLastSubmittedData(data);

    // Fail if username or email is "fail" or starts with "error"
    if (
      data.identifier.toLowerCase().includes("error") ||
      data.password === "wrongpassword"
    ) {
      throw new Error("Invalid username/email or password. Please try again.");
    }

    // Success response
    return {
      success: true,
      message: `Welcome back, ${data.identifier}! Authentication successful. (Remember: ${
        data.rememberMe ? "Yes" : "No"
      })`,
    };
  };

  return (
    <div className="w-full flex flex-col justify-between min-h-[calc(100vh-6rem)]">
      {/* Top Banner / Info header */}
      <div className="max-w-4xl mx-auto w-full mb-8 text-center">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700 dark:bg-indigo-900/60 dark:text-indigo-300 mb-3">
          Reusable Component Showcase
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Authentication UI Component
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Fully responsive, accessible, and customizable login form built with atomic UI components, field-level validation, and state feedback.
        </p>

        {/* Configuration Selector */}
        <div className="mt-6 flex justify-center gap-3">
          <button
            onClick={() => setActiveTab("standard")}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
              activeTab === "standard"
                ? "bg-indigo-600 text-white shadow"
                : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50"
            }`}
          >
            Default Configuration
          </button>
          <button
            onClick={() => setActiveTab("custom")}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
              activeTab === "custom"
                ? "bg-indigo-600 text-white shadow"
                : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50"
            }`}
          >
            Custom Themed & Configured
          </button>
        </div>
      </div>

      {/* Main Form Display */}
      <div className="max-w-md mx-auto w-full">
        {activeTab === "standard" ? (
          <LoginForm
            onSubmit={handleAuthenticate}
            onForgotPassword={() =>
              setModalMessage("Forgot Password modal / navigation triggered!")
            }
            onRegister={() =>
              setModalMessage("Sign Up / Registration navigation triggered!")
            }
          />
        ) : (
          <LoginForm
            title="Developer Portal"
            subtitle="Access your API keys, logs, and telemetry dashboard"
            identifierLabel="Work Email or GitHub Handle"
            identifierPlaceholder="user@company.com or username"
            passwordLabel="Security Token / Password"
            rememberMeLabel="Trust this device for 30 days"
            submitButtonText="Authorize Session"
            registerText="New team member?"
            registerLinkText="Request developer access"
            minPasswordLength={8}
            onSubmit={handleAuthenticate}
            onForgotPassword={() =>
              setModalMessage("Custom password recovery workflow invoked.")
            }
            onRegister={() =>
              setModalMessage("Team access request form opened.")
            }
            logo={
              <div className="w-12 h-12 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-xl shadow-lg shadow-indigo-500/30">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            }
          />
        )}

        {/* Interactive Helper Box */}
        <div className="mt-8 bg-white/70 dark:bg-slate-900/70 backdrop-blur border border-slate-200 dark:border-slate-800 rounded-xl p-4 text-xs text-slate-600 dark:text-slate-400">
          <p className="font-semibold text-slate-800 dark:text-slate-200 mb-2">
            Interactive Test Scenarios:
          </p>
          <ul className="space-y-1 list-disc list-inside">
            <li>
              <strong>Success State:</strong> Enter any valid email (e.g. <span className="font-mono text-indigo-600 dark:text-indigo-400">user@example.com</span>) and password (at least 6 characters).
            </li>
            <li>
              <strong>Failed State:</strong> Enter <span className="font-mono text-red-500">error@example.com</span> or password <span className="font-mono text-red-500">wrongpassword</span>.
            </li>
            <li>
              <strong>Validation Errors:</strong> Try submitting empty, invalid email format, or short password (&lt; 6 chars).
            </li>
            <li>
              <strong>Show/Hide Password:</strong> Click the eye icon in the password field to toggle plain text visibility.
            </li>
          </ul>

          {lastSubmittedData && (
            <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800">
              <span className="font-medium text-slate-700 dark:text-slate-300">Last Received Submission:</span>
              <pre className="mt-1 p-2 bg-slate-100 dark:bg-slate-800 rounded overflow-x-auto text-[11px] font-mono">
                {JSON.stringify(lastSubmittedData, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>

      {/* Action Notification Modal / Toast */}
      {modalMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl max-w-sm w-full p-6 text-center shadow-2xl">
            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">
              Action Triggered
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-6">
              {modalMessage}
            </p>
            <button
              onClick={() => setModalMessage(null)}
              className="w-full py-2 px-4 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-12 text-center text-xs text-slate-400">
        Reusable Authentication Component • Responsive across mobile, tablet, and desktop
      </footer>
    </div>
  );
}
