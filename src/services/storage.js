// Victoria Game - Local Storage Service
// Manages persistent storage for game state

const STORAGE_KEYS = {
  GAME_CODE: 'victoria_game_code',
  FACTION: 'victoria_faction',
  PLAYER_NAME: 'victoria_player_name',
};

/**
 * Storage Service for Victoria Game
 * Handles localStorage operations with error handling
 */
const StorageService = {
  /**
   * Save game code to localStorage
   * @param {string} gameCode
   */
  saveGameCode(gameCode) {
    try {
      if (gameCode) {
        localStorage.setItem(STORAGE_KEYS.GAME_CODE, gameCode);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error saving game code:', error);
      return false;
    }
  },

  /**
   * Get saved game code from localStorage
   * @returns {string|null}
   */
  getGameCode() {
    try {
      return localStorage.getItem(STORAGE_KEYS.GAME_CODE);
    } catch (error) {
      console.error('Error getting game code:', error);
      return null;
    }
  },

  /**
   * Remove game code from localStorage
   */
  clearGameCode() {
    try {
      localStorage.removeItem(STORAGE_KEYS.GAME_CODE);
      return true;
    } catch (error) {
      console.error('Error clearing game code:', error);
      return false;
    }
  },

  /**
   * Save faction choice to localStorage
   * @param {string} factionId
   */
  saveFaction(factionId) {
    try {
      if (factionId) {
        localStorage.setItem(STORAGE_KEYS.FACTION, factionId);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error saving faction:', error);
      return false;
    }
  },

  /**
   * Get saved faction from localStorage
   * @returns {string|null}
   */
  getFaction() {
    try {
      return localStorage.getItem(STORAGE_KEYS.FACTION);
    } catch (error) {
      console.error('Error getting faction:', error);
      return null;
    }
  },

  /**
   * Remove faction from localStorage
   */
  clearFaction() {
    try {
      localStorage.removeItem(STORAGE_KEYS.FACTION);
      return true;
    } catch (error) {
      console.error('Error clearing faction:', error);
      return false;
    }
  },

  /**
   * Save player name to localStorage
   * @param {string} playerName
   */
  savePlayerName(playerName) {
    try {
      if (playerName) {
        localStorage.setItem(STORAGE_KEYS.PLAYER_NAME, playerName);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error saving player name:', error);
      return false;
    }
  },

  /**
   * Get saved player name from localStorage
   * @returns {string|null}
   */
  getPlayerName() {
    try {
      return localStorage.getItem(STORAGE_KEYS.PLAYER_NAME);
    } catch (error) {
      console.error('Error getting player name:', error);
      return null;
    }
  },

  /**
   * Clear all game-related data from localStorage
   */
  clearAll() {
    try {
      Object.values(STORAGE_KEYS).forEach((key) => {
        localStorage.removeItem(key);
      });
      return true;
    } catch (error) {
      console.error('Error clearing all storage:', error);
      return false;
    }
  },

  /**
   * Get all saved game data
   * @returns {{gameCode: string|null, faction: string|null, playerName: string|null}}
   */
  getAllData() {
    return {
      gameCode: this.getGameCode(),
      faction: this.getFaction(),
      playerName: this.getPlayerName(),
    };
  },

  /**
   * Check if there's a saved game session
   * @returns {boolean}
   */
  hasSavedSession() {
    return !!(this.getGameCode() && this.getFaction());
  },

  /**
   * Save complete game session
   * @param {string} gameCode
   * @param {string} factionId
   */
  saveSession(gameCode, factionId) {
    this.saveGameCode(gameCode);
    this.saveFaction(factionId);
  },
};

export default StorageService;
