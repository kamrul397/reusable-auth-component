import { z } from "zod";

export interface LoginFormData {
  identifier: string;
  password: string;
  rememberMe: boolean;
}

export interface ValidationErrors {
  identifier?: string;
  password?: string;
  general?: string;
}

// Regex for checking a valid email address
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Regex for checking valid alphanumeric username (3-20 characters, letters, numbers, underscores)
export const USERNAME_REGEX = /^[a-zA-Z0-9_]{3,20}$/;

/**
 * Validates identifier which can be either an email address or a valid username
 */
export function validateIdentifier(value: string, allowUsername = true): string | null {
  const trimmed = value.trim();
  if (!trimmed) {
    return "Email or username is required";
  }

  // If it contains an @, validate as email
  if (trimmed.includes("@")) {
    if (!EMAIL_REGEX.test(trimmed)) {
      return "Please enter a valid email address";
    }
    return null;
  }

  // If username is allowed, validate format
  if (allowUsername) {
    if (!USERNAME_REGEX.test(trimmed)) {
      return "Username must be 3-20 characters (letters, numbers, or _)";
    }
    return null;
  }

  return "Please enter a valid email address";
}

/**
 * Validates password requirement (non-empty, minimum length)
 */
export function validatePassword(password: string, minLength = 6): string | null {
  if (!password) {
    return "Password is required";
  }
  if (password.length < minLength) {
    return `Password must be at least ${minLength} characters`;
  }
  return null;
}

/**
 * Full form validator returning structured field-level errors
 */
export function validateLoginForm(
  data: Pick<LoginFormData, "identifier" | "password">,
  options?: { allowUsername?: boolean; minPasswordLength?: number }
): { isValid: boolean; errors: ValidationErrors } {
  const errors: ValidationErrors = {};

  const identifierError = validateIdentifier(data.identifier, options?.allowUsername ?? true);
  if (identifierError) {
    errors.identifier = identifierError;
  }

  const passwordError = validatePassword(data.password, options?.minPasswordLength ?? 6);
  if (passwordError) {
    errors.password = passwordError;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

// Zod schema alternative for projects preferring schema-based validation
export const loginSchema = z.object({
  identifier: z
    .string()
    .min(1, "Email or username is required")
    .refine((val) => EMAIL_REGEX.test(val) || USERNAME_REGEX.test(val), {
      message: "Enter a valid email address or username (3-20 characters)",
    }),
  password: z
    .string()
    .min(1, "Password is required")
    .min(6, "Password must be at least 6 characters"),
  rememberMe: z.boolean().default(false),
});
