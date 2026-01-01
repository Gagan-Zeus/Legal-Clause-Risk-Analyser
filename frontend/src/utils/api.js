/**
 * API utility functions for communicating with backend
 */

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

/**
 * Analyze a document
 * @param {File|string} input - File object or raw text
 * @returns {Promise} Analysis result
 */
export const analyzeDocument = async (input) => {
  const formData = new FormData();

  if (input instanceof File) {
    formData.append('file', input);
  } else if (typeof input === 'string') {
    // For raw text input
    return fetch(`${API_BASE_URL}/analyze`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text: input }),
    }).then(handleResponse);
  }

  return fetch(`${API_BASE_URL}/analyze`, {
    method: 'POST',
    body: formData,
  }).then(handleResponse);
};

/**
 * Analyze a single clause text
 * @param {string} text - Clause text
 * @returns {Promise} Analysis result
 */
export const analyzeText = async (text) => {
  return fetch(`${API_BASE_URL}/analyze-text`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text }),
  }).then(handleResponse);
};

/**
 * Get available patterns
 * @returns {Promise} Pattern information
 */
export const getPatterns = async () => {
  return fetch(`${API_BASE_URL}/patterns`).then(handleResponse);
};

/**
 * Health check
 * @returns {Promise} Health status
 */
export const healthCheck = async () => {
  return fetch(`${API_BASE_URL}/health`).then(handleResponse);
};

/**
 * Handle API response
 * @param {Response} response - Fetch response
 * @returns {Promise} Parsed JSON data
 */
const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({
      error: `HTTP ${response.status}: ${response.statusText}`,
    }));
    throw new Error(error.error || 'API request failed');
  }
  return response.json();
};

const api = {
  analyzeDocument,
  analyzeText,
  getPatterns,
  healthCheck,
};

export default api;
