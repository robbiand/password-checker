export interface PasswordValidationResult {
  valid: boolean
  errors: string[]
}

export function validatePassword(password: string): PasswordValidationResult {
  const errors: string[] = []

  if (password.length < 10) {
    errors.push("Password must be at least 10 characters long")
  }

  if (password.length > 24) {
    errors.push("Password must be at most 24 characters long")
  }

  if (/\s/.test(password)) {
    errors.push("Password cannot contain spaces")
  }

  if (!/[0-9]/.test(password)) {
    errors.push("Password must contain at least one number")
  }

  if (!/[A-Z]/.test(password)) {
    errors.push("Password must contain at least one uppercase letter")
  }

  if (!/[a-z]/.test(password)) {
    errors.push("Password must contain at least one lowercase letter")
  }

  return {
    valid: errors.length === 0,
    errors
  }
}