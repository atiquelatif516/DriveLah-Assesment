/**
 * Application constants
 */

// LocalStorage keys
export const STORAGE_KEYS = {
  DEVICE_DATA: 'drivelah_device_data',
  USER_PREFERENCES: 'drivelah_user_preferences',
};

// Device types
export const DEVICE_TYPES = {
  PRIMARY_GPS: 'Primary GPS',
  SECONDARY_GPS: 'Secondary GPS',
  DRIVE_MATE_GO: 'Drive mate Go',
  LOCKBOX: 'Lockbox',
};

// Navigation steps
export const NAVIGATION_STEPS = {
  LOCATION: 'location',
  ABOUT: 'about',
  FEATURES: 'features',
  RULES: 'rules',
  PRICING: 'pricing',
  PROMOTION: 'promotion',
  PICTURES: 'pictures',
  INSURANCE: 'insurance',
  SUBSCRIPTION: 'subscription',
  DEVICE: 'device',
  EASY_ACCESS: 'easy-access',
};

// File upload constraints
export const FILE_CONSTRAINTS = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ACCEPTED_TYPES: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'],
};

// Breakpoints (matching Tailwind defaults)
export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  '2XL': 1536,
};

// Animation durations (in ms)
export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
};

// API endpoints (for future use)
export const API_ENDPOINTS = {
  DEVICES: '/api/devices',
  UPLOAD: '/api/upload',
};

// Error messages
export const ERROR_MESSAGES = {
  FILE_TOO_LARGE: 'File size exceeds the maximum limit of 5MB',
  INVALID_FILE_TYPE: 'Please upload a valid image file (JPEG, PNG, GIF, WebP)',
  REQUIRED_FIELD: 'This field is required',
  INVALID_SERIAL_NUMBER: 'Please enter a valid serial number (minimum 3 characters)',
  STORAGE_ERROR: 'Unable to save data. Please check your browser settings.',
};

// Success messages
export const SUCCESS_MESSAGES = {
  DEVICE_SAVED: 'Device information saved successfully',
  IMAGE_UPLOADED: 'Image uploaded successfully',
  FORM_SUBMITTED: 'Form submitted successfully',
};

export default {
  STORAGE_KEYS,
  DEVICE_TYPES,
  NAVIGATION_STEPS,
  FILE_CONSTRAINTS,
  BREAKPOINTS,
  ANIMATION_DURATION,
  API_ENDPOINTS,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
};
