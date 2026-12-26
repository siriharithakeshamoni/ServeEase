export const validateEmail = (v) => (!v.trim() ? 'Enter your email address.' : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter a valid email address.')
export const validatePassword = (v) => (!v ? 'Enter a password.' : v.length < 8 ? 'Use at least 8 characters.' : !/[A-Za-z]/.test(v) || !/\d/.test(v) ? 'Include at least one letter and one number.' : '')
export const validatePhone = (v) => (/^[6-9]\d{9}$/.test(v.trim()) ? '' : 'Enter a 10-digit mobile number.')
export const validateName = (v) => (v.trim().length < 2 ? 'Enter your full name.' : '')
