/**
 * Validates if a string is not empty
 * @param {string} value - Value to validate
 * @returns {boolean}
 */
export const isNotEmpty = value => {
  return value && value.trim().length > 0;
};

/**
 * Validates serial number format
 * @param {string} serialNumber - Serial number to validate
 * @returns {boolean}
 */
export const isValidSerialNumber = serialNumber => {
  // Basic validation - not empty and reasonable length
  return serialNumber && serialNumber.trim().length >= 3;
};

/**
 * Validates image file
 * @param {File} file - File to validate
 * @returns {{ valid: boolean, error?: string }}
 */
export const validateImageFile = file => {
  if (!file) {
    return { valid: false, error: 'No file provided' };
  }

  // Check if it's an image
  if (!file.type.startsWith('image/')) {
    return { valid: false, error: 'File must be an image' };
  }

  // Check file size (max 5MB)
  const maxSize = 5 * 1024 * 1024; // 5MB in bytes
  if (file.size > maxSize) {
    return { valid: false, error: 'Image size must be less than 5MB' };
  }

  return { valid: true };
};

/**
 * Validates device data
 * @param {Object} device - Device object to validate
 * @returns {{ valid: boolean, errors: string[] }}
 */
export const validateDevice = device => {
  const errors = [];

  // If bringing own device, serial number is required
  if (device.bringingOwnDevice && !isValidSerialNumber(device.serialNumber)) {
    errors.push(`Device ${device.id}: Serial number is required`);
  }

  // If not bringing own device, image should be uploaded
  if (!device.bringingOwnDevice && !device.imageUrl) {
    errors.push(`Device ${device.id}: Please upload an image of the device`);
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

/**
 * Validates all devices
 * @param {Array} devices - Array of device objects
 * @returns {{ valid: boolean, errors: string[] }}
 */
export const validateAllDevices = devices => {
  const allErrors = [];

  devices.forEach(device => {
    const { errors } = validateDevice(device);
    allErrors.push(...errors);
  });

  return {
    valid: allErrors.length === 0,
    errors: allErrors,
  };
};

/**
 * Formats file size to human-readable format
 * @param {number} bytes - Size in bytes
 * @returns {string}
 */
export const formatFileSize = bytes => {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
};

/**
 * Debounce function to limit function calls
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function}
 */
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};
