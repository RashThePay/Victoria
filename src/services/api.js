// Victoria Game API Service
// Communicates with Google Apps Script backend

// TODO: Replace with your deployed Google Apps Script URL
const API_URL = "https://script.google.com/macros/s/AKfycbylq56cZ-i6WgblHePFCTZtqTUKc6B49n6PbZbUsmEG0_wjj2_YbCNFthiRkizIuMln/exec";

/**
 * Make a GET request to the backend
 */
async function apiRequest(payload) {
  try {
    const response = await fetch(`${API_URL}?${new URLSearchParams(payload)}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API Request Error:', error);
    return { error: 'خطا در اتصال به سرور' };
  }
}

/**
 * Create a new game
 * @returns {Promise<{success: boolean, gameCode: string} | {error: string}>}
 */
export async function createGame() {
  return apiRequest({ action: 'createGame' });
}

/**
 * Get the current state of a game
 * @param {string} gameCode - The game identifier
 * @returns {Promise<{success: boolean, state: object} | {error: string}>}
 */
export async function getGameState(gameCode) {
  return apiRequest({
    action: 'getGameState',
    gameCode,
  });
}

/**
 * Submit a player's stance for the current round
 * @param {string} gameCode - The game identifier
 * @param {string} faction - Player's faction
 * @param {string} stance - Selected stance (defensive/cooperative/aggressive)
 * @param {string} target - Target faction
 * @returns {Promise<{success: boolean, message: string} | {error: string}>}
 */
export async function submitStance(gameCode, faction, stance, target) {
  return apiRequest({
    action: 'submitStance',
    gameCode,
    faction,
    stance,
    target,
  });
}

/**
 * Submit a player's action for the current round
 * @param {string} gameCode - The game identifier
 * @param {string} faction - Player's faction
 * @param {string} actionType - Action type (build/pressure/influence)
 * @param {boolean} useSpecial - Whether to use special action
 * @returns {Promise<{success: boolean, message: string} | {error: string}>}
 */
export async function submitAction(gameCode, faction, actionType, useSpecial = false) {
  return apiRequest({
    action: 'submitAction',
    gameCode,
    faction,
    actionType,
    useSpecial: useSpecial ? 'true' : 'false',
  });
}

/**
 * Get stance submission status for current round
 * @param {string} gameCode - The game identifier
 * @returns {Promise<{success: boolean, submitted: string[], remaining: string[], allSubmitted: boolean, stances: object} | {error: string}>}
 */
export async function getStanceStatus(gameCode) {
  return apiRequest({
    action: 'getStanceStatus',
    gameCode,
  });
}

/**
 * Get action submission status for current round
 * @param {string} gameCode - The game identifier
 * @returns {Promise<{success: boolean, submitted: string[], remaining: string[], allSubmitted: boolean} | {error: string}>}
 */
export async function getSubmissionStatus(gameCode) {
  return apiRequest({
    action: 'getSubmissionStatus',
    gameCode,
  });
}

/**
 * Get available options for a faction (considering restrictions)
 * @param {string} gameCode - The game identifier
 * @param {string} faction - Player's faction
 * @returns {Promise<{success: boolean, availableStances: object, availableActions: object, specialActionAvailable: boolean, specialActionConditionsMet: boolean} | {error: string}>}
 */
export async function getAvailableOptions(gameCode, faction) {
  return apiRequest({
    action: 'getAvailableOptions',
    gameCode,
    faction,
  });
}

// Export API URL for configuration display
export { API_URL };
