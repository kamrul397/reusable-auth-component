"use client";

import React, { forwardRef } from "react";

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: React.ReactNode;
  id?: string;
  error?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, id, error, className = "", disabled, ...props }, ref) => {
    const generatedId = id || `checkbox-${Math.random().toString(36).substring(2, 9)}`;

    return (
      <div className="flex flex-col">
        <label htmlFor={generatedId} className={`inline-flex items-center gap-2.5 cursor-pointer select-none ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}>
          <input
            id={generatedId}
            ref={ref}
            type="checkbox"
            disabled={disabled}
            className={`w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-1 focus:ring-2 transition duration-150 cursor-pointer disabled:cursor-not-allowed ${className}`}
            {...props}
          />
          <span className="text-sm text-slate-600 dark:text-slate-300 font-normal">
            {label}
          </span>
        </label>
        {error && (
          <p className="mt-1 text-xs text-red-500">{error}</p>
        )}
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";
