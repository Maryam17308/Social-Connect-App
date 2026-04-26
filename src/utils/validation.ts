// src/utils/validation.ts

/**
 * Email ko check karne ke liye Regex (Rules)
 */
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Password ki length check karne ke liye function
 */
export const validatePassword = (password: string): boolean => {
  // Sir ki requirement ke mutabiq password SECURE hona chahiye
  return password.length >= 6;
};

/**
 * Poore form ki validation ek saath handle karne ke liye
 */
export const getValidationError = (email: string, password: string): string | null => {
  if (!email.trim() || !password.trim()) {
    return "Please fill in all fields."; // Khali fields ke liye error
  }
  
  if (!validateEmail(email)) {
    return "Please enter a valid email address."; // Galat email format ke liye error
  }
  
  if (!validatePassword(password)) {
    return "Password must be at least 6 characters long."; // Chote password ke liye error
  }

  return null; // Agar sab theek hai to null bhejega
};


//humne login ko ui se alag rakha hai taake code clean rahe.login or sigup ma bar bar rules nahi likny ho gay bass yaha syy import kary