export interface ValidationResult {
  isValid: boolean;
  message?: string;
}

export class AuthValidator {
  static validateEmail(email: string): ValidationResult {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      return { isValid: false, message: "Email field cannot be empty." };
    }
    if (!emailRegex.test(email)) {
      return { isValid: false, message: "Please enter a valid email address." };
    }
    return { isValid: true };
  }

  static validateUsername(username: string): ValidationResult {
    const usernameRegex = /^[a-zA-Z0-9_]+$/;
    if (!username) {
      return { isValid: false, message: "Username cannot be empty." };
    }
    if (username.length < 3) {
      return { isValid: false, message: "Username must be at least 3 characters long." };
    }
    if (/\s/.test(username)) {
      return { isValid: false, message: "Username cannot contain spaces." };
    }
    if (!usernameRegex.test(username)) {
      return { isValid: false, message: "Username can only contain letters, numbers, and underscores." };
    }
    return { isValid: true };
  }

  static validateUsernameOrEmail(input: string): ValidationResult {
    if (!input) {
      return { isValid: false, message: "Username or Email field cannot be empty." };
    }
    
    if (input.includes('@')) {
      return this.validateEmail(input);
    } else {
      return this.validateUsername(input);
    }
  }

  static validatePassword(password: string): ValidationResult {
    if (!password) {
      return { isValid: false, message: "Password field cannot be empty." };
    }
    if (password.length < 6) {
      return { isValid: false, message: "Password must be at least 6 characters long." };
    }
    return { isValid: true };
  }
}
