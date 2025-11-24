/**
 * Opens a URL in a new tab with security measures
 * @param {string} url - The URL to open
 */
export const openExternalLink = (url) => {
  window.open(url, "_blank", "noopener,noreferrer");
};

/**
 * Prevents event propagation
 * @param {Event} event - The event object
 */
export const stopPropagation = (event) => {
  event.stopPropagation();
};

/**
 * Validates email format
 * @param {string} email - Email to validate
 * @returns {boolean} - True if valid email format
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validates phone number format (Indian)
 * @param {string} phone - Phone number to validate
 * @returns {boolean} - True if valid phone format
 */
export const isValidPhone = (phone) => {
  const phoneRegex = /^[6-9]\d{9}$/;
  return phoneRegex.test(phone.replace(/\D/g, ''));
};