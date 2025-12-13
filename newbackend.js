// ====================
// VICTORIA GAME BACKEND
// Google Apps Script Backend for Victoria Political Simulation Game
// ====================

const FACTIONS = ['landlords', 'devout', 'military', 'capitalists', 'intellectuals', 'workers'];
const CLASSES = ['nobles', 'clergy', 'merchants', 'bureaucrats', 'farmers', 'soldiers', 'laborers', 'peasants'];

const INITIAL_STATE = {
  round: 1,
  populations: {
    nobles: 120000,
    clergy: 120000,
    merchants: 60000,
    bureaucrats: 30000,
    farmers: 900000,
    soldiers: 180000,
    laborers: 480000,
    peasants: 4110000
  },
  perCapita: {
    nobles: 300,
    clergy: 180,
    merchants: 150,
    bureaucrats: 120,
    farmers: 12,
    soldiers: 20,
    laborers: 8,
    peasants: 1
  },
  alignments: {
    nobles: { landlords: 90, devout: 20, military: 50, capitalists: 30, intellectuals: 20, workers: 0 },
    clergy: { landlords: 20, devout: 80, military: 20, capitalists: 10, intellectuals: 0, workers: 20 },
    merchants: { landlords: 20, devout: 20, military: 20, capitalists: 60, intellectuals: 30, workers: 0 },
    bureaucrats: { landlords: 20, devout: 20, military: 10, capitalists: 30, intellectuals: 70, workers: 30 },
    farmers: { landlords: 60, devout: 50, military: 20, capitalists: 30, intellectuals: 20, workers: 30 },
    soldiers: { landlords: 20, devout: 30, military: 80, capitalists: 10, intellectuals: 20, workers: 30 },
    laborers: { landlords: 0, devout: 20, military: 20, capitalists: 0, intellectuals: 50, workers: 80 },
    peasants: { landlords: 0, devout: 20, military: 10, capitalists: 10, intellectuals: 0, workers: 10 }
  },
  scores: {
    landlords: 0,
    devout: 0,
    military: 0,
    capitalists: 0,
    intellectuals: 0,
    workers: 0
  },
  specialsUsed: {
    landlords: false,
    devout: false,
    military: false,
    capitalists: false,
    intellectuals: false,
    workers: false
  },
  roundHistory: [],
  lastRoundScores: {},
  lastRoundResult: null
};

// ====================
// WEB APP ENTRY POINTS
// ====================

function doOptions(e) {
  return ContentService.createTextOutput()
    .setMimeType(ContentService.MimeType.JSON)
    .setContent(JSON.stringify({ status: 'ok' }))
    .setHeaders({
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400'
    });
}

function doGet(e) {
  try {
    const action = e.parameter.action;
    let result;

    switch (action) {
      case 'createGame':
        result = createGame();
        break;
      case 'getGameState':
        result = getGameState(e.parameter.gameCode);
        break;
      case 'submitStance':
        result = submitStance(
          e.parameter.gameCode,
          e.parameter.faction,
          e.parameter.stance,
          e.parameter.target
        );
        break;
      case 'submitAction':
        result = submitAction(
          e.parameter.gameCode,
          e.parameter.faction,
          e.parameter.actionType,
          e.parameter.useSpecial === 'true'
        );
        break;
      case 'getStanceStatus':
        result = getStanceStatus(e.parameter.gameCode);
        break;
      case 'getSubmissionStatus':
        result = getSubmissionStatus(e.parameter.gameCode);
        break;
      case 'getAvailableOptions':
        result = getAvailableOptions(e.parameter.gameCode, e.parameter.faction);
        break;
      case 'test':
        result = { success: true, message: 'API is working!' };
        break;
      default:
        result = { error: 'Unknown action' };
    }

    return ContentService.createTextOutput(JSON.stringify(result))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      error: error.toString(),
      stack: error.stack
    }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// ====================
// GAME MANAGEMENT
// ====================

function createGame() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const gamesSheet = getOrCreateSheet(ss, 'Games');
  const statesSheet = getOrCreateSheet(ss, 'GameStates');

  const gameCode = generateGameCode();
  gamesSheet.appendRow([gameCode, new Date(), 'active', 1]);

  const stateData = JSON.stringify(INITIAL_STATE);
  statesSheet.appendRow([gameCode, stateData, new Date()]);

  return { success: true, gameCode: gameCode };
}

function getGameState(gameCode) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const statesSheet = ss.getSheetByName('GameStates');

  if (!statesSheet) {
    return { error: 'Game not found' };
  }

  const data = statesSheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === gameCode) {
      const state = JSON.parse(data[i][1]);
      state.influence = calculateInfluence(state);

      // Get current round submissions to determine what to reveal
      const submissionsSheet = ss.getSheetByName('Submissions');
      if (submissionsSheet && state.round <= 7) {
        const subData = submissionsSheet.getDataRange().getValues();
        const currentRoundSubmissions = {};

        for (let j = 1; j < subData.length; j++) {
          if (subData[j][0] === gameCode && subData[j][1] === state.round) {
            const faction = subData[j][2];
            currentRoundSubmissions[faction] = {
              stance: subData[j][3],
              target: subData[j][4],
              action: subData[j][5],
              useSpecial: subData[j][6]
            };
          }
        }

        // Check if all stances submitted
        const allStancesSubmitted = FACTIONS.every(f =>
          currentRoundSubmissions[f] &&
          currentRoundSubmissions[f].stance &&
          currentRoundSubmissions[f].target
        );

        // Check if all actions submitted
        const allActionsSubmitted = FACTIONS.every(f =>
          currentRoundSubmissions[f] &&
          currentRoundSubmissions[f].action
        );

        // Add submission info to state (but hide sensitive data)
        state.currentRoundSubmissions = {};

        FACTIONS.forEach(f => {
          const sub = currentRoundSubmissions[f];
          if (sub) {
            state.currentRoundSubmissions[f] = {
              hasStance: !!(sub.stance && sub.target),
              hasAction: !!sub.action,
              // Only reveal stance if all stances submitted
              stance: allStancesSubmitted ? sub.stance : null,
              target: allStancesSubmitted ? sub.target : null,
              // Never reveal actions until round resolves (actions are secret)
              action: null,
              useSpecial: null
            };
          } else {
            state.currentRoundSubmissions[f] = {
              hasStance: false,
              hasAction: false,
              stance: null,
              target: null,
              action: null,
              useSpecial: null
            };
          }
        });
      }

      return { success: true, state: state };
    }
  }

  return { error: 'Game not found' };
}

function submitStance(gameCode, faction, stance, target) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const submissionsSheet = getOrCreateSheet(ss, 'Submissions');

  // Validate inputs
  if (!FACTIONS.includes(faction)) {
    return { error: 'Invalid faction' };
  }
  if (!['defensive', 'cooperative', 'aggressive'].includes(stance)) {
    return { error: 'Invalid stance' };
  }
  if (!FACTIONS.includes(target) || target === faction) {
    return { error: 'Invalid target' };
  }

  // Get current game state
  const gameState = getGameState(gameCode);
  if (gameState.error) return gameState;

  const currentRound = gameState.state.round;

  // Check if game has ended
  if (currentRound > 7) {
    return { error: 'Game has ended' };
  }

  // Check stance restrictions from previous round special actions
  const restrictions = gameState.state.nextRoundRestrictions || {};

  if (stance === 'aggressive' && restrictions.noAggressiveExcept && restrictions.noAggressiveExcept !== faction) {
    return { error: 'موضع تهاجمی در این دور مسدود شده است' };
  }

  if (stance === 'defensive' && restrictions.noDefensiveExcept && restrictions.noDefensiveExcept !== faction) {
    return { error: 'موضع دفاعی در این دور مسدود شده است' };
  }

  if (stance === 'cooperative' && restrictions.noCooperativeExcept) {
    // Cooperative is allowed only from/to the special faction
    const allowedFaction = restrictions.noCooperativeExcept;
    if (faction !== allowedFaction && target !== allowedFaction) {
      return { error: 'موضع همکاری در این دور مسدود شده است' };
    }
  }

  // Check if already submitted - update or create
  const data = submissionsSheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === gameCode && data[i][1] === currentRound && data[i][2] === faction) {
      // Update existing row - only update stance and target columns
      submissionsSheet.getRange(i + 1, 4, 1, 2).setValues([[stance, target]]);
      return { success: true, message: 'Stance updated' };
    }
  }

  // Add new submission row with empty action fields
  submissionsSheet.appendRow([gameCode, currentRound, faction, stance, target, '', '', new Date()]);

  return { success: true, message: 'Stance submitted' };
}

function submitAction(gameCode, faction, actionType, useSpecial) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const submissionsSheet = getOrCreateSheet(ss, 'Submissions');

  // Validate inputs
  if (!FACTIONS.includes(faction)) {
    return { error: 'Invalid faction' };
  }
  if (!['build', 'pressure', 'influence'].includes(actionType)) {
    return { error: 'Invalid action type' };
  }

  // Get current game state
  const gameState = getGameState(gameCode);
  if (gameState.error) return gameState;

  const currentRound = gameState.state.round;

  // Check if game has ended
  if (currentRound > 7) {
    return { error: 'Game has ended' };
  }

  // Check action restrictions from previous round special actions
  const restrictions = gameState.state.nextRoundRestrictions || {};

  if (actionType === 'build' && restrictions.noBuildExcept && restrictions.noBuildExcept !== faction) {
    return { error: 'اقدام ساخت در این دور مسدود شده است' };
  }

  if (actionType === 'pressure' && restrictions.noPressureExcept && restrictions.noPressureExcept !== faction) {
    return { error: 'اقدام فشار در این دور مسدود شده است' };
  }

  if (actionType === 'influence' && restrictions.noInfluenceExcept && restrictions.noInfluenceExcept !== faction) {
    return { error: 'اقدام نفوذ در این دور مسدود شده است' };
  }

  // Check if special action already used
  if (useSpecial && gameState.state.specialsUsed[faction]) {
    return { error: 'Special action already used' };
  }

  // Check if stance was submitted first
  const data = submissionsSheet.getDataRange().getValues();
  let rowIndex = -1;
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === gameCode && data[i][1] === currentRound && data[i][2] === faction) {
      rowIndex = i;
      break;
    }
  }

  if (rowIndex === -1) {
    return { error: 'Must submit stance before action' };
  }

  // Check if all stances have been submitted (required before actions)
  const stanceStatus = getStanceStatus(gameCode);
  if (!stanceStatus.allSubmitted) {
    return { error: 'All stances must be submitted before actions' };
  }

  // Update action fields
  submissionsSheet.getRange(rowIndex + 1, 6, 1, 2).setValues([[actionType, useSpecial ? 'yes' : 'no']]);

  // Check if all actions submitted and resolve
  checkAndResolveRound(gameCode, currentRound);

  return { success: true, message: 'Action submitted' };
}

function getStanceStatus(gameCode) {
  const gameState = getGameState(gameCode);
  if (gameState.error) return gameState;

  const currentRound = gameState.state.round;
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const submissionsSheet = ss.getSheetByName('Submissions');

  if (!submissionsSheet) {
    return {
      success: true,
      submitted: [],
      remaining: FACTIONS,
      allSubmitted: false,
      stances: {},
      actionLevels: {}
    };
  }

  const data = submissionsSheet.getDataRange().getValues();
  const submitted = [];
  const stances = {};

  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === gameCode && data[i][1] === currentRound) {
      const faction = data[i][2];
      const stance = data[i][3];
      const target = data[i][4];

      // Only count as submitted if stance and target are filled
      if (stance && target) {
        submitted.push(faction);
        // Only reveal stances if all submitted
        if (submitted.length === FACTIONS.length || FACTIONS.every(f => {
          // Check if this faction has submitted
          return data.some(row =>
            row[0] === gameCode &&
            row[1] === currentRound &&
            row[2] === f &&
            row[3] &&
            row[4]
          );
        })) {
          stances[faction] = { stance: stance, target: target };
        }
      }
    }
  }

  const remaining = FACTIONS.filter(f => !submitted.includes(f));
  const allSubmitted = remaining.length === 0;

  // Calculate action levels if all stances submitted
  let actionLevels = {};
  if (allSubmitted) {
    // Get influence to determine underdogs
    const influence = gameState.state.influence;
    const underdogFactions = FACTIONS.filter(f => influence[f] < 12);

    // Build submissions object from stances
    const submissions = {};
    Object.keys(stances).forEach(f => {
      submissions[f] = stances[f];
    });

    // Calculate action levels using existing function
    actionLevels = calculateActionLevels(submissions, underdogFactions);
  }

  return {
    success: true,
    submitted: submitted,
    remaining: remaining,
    allSubmitted: allSubmitted,
    // Only reveal stances if all submitted
    stances: allSubmitted ? stances : {},
    // Only reveal action levels if all submitted
    actionLevels: allSubmitted ? actionLevels : {}
  };
}

function getSubmissionStatus(gameCode) {
  const gameState = getGameState(gameCode);
  if (gameState.error) return gameState;

  const currentRound = gameState.state.round;
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const submissionsSheet = ss.getSheetByName('Submissions');

  if (!submissionsSheet) {
    return {
      success: true,
      submitted: [],
      remaining: FACTIONS,
      allSubmitted: false
    };
  }

  const data = submissionsSheet.getDataRange().getValues();
  const submitted = [];

  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === gameCode && data[i][1] === currentRound) {
      const faction = data[i][2];
      const action = data[i][5];

      // Only count as submitted if action is filled
      if (action) {
        submitted.push(faction);
      }
    }
  }

  const remaining = FACTIONS.filter(f => !submitted.includes(f));

  return {
    success: true,
    submitted: submitted,
    remaining: remaining,
    allSubmitted: remaining.length === 0
  };
}

function getAvailableOptions(gameCode, faction) {
  const gameState = getGameState(gameCode);
  if (gameState.error) return gameState;

  const state = gameState.state;
  const restrictions = state.nextRoundRestrictions || {};

  // Available stances
  const availableStances = {
    defensive: true,
    cooperative: true,
    aggressive: true
  };

  // Check stance restrictions
  if (restrictions.noAggressiveExcept && restrictions.noAggressiveExcept !== faction) {
    availableStances.aggressive = false;
  }
  if (restrictions.noDefensiveExcept && restrictions.noDefensiveExcept !== faction) {
    availableStances.defensive = false;
  }
  if (restrictions.noCooperativeExcept && restrictions.noCooperativeExcept !== faction) {
    availableStances.cooperative = false;
  }

  // Available actions
  const availableActions = {
    build: true,
    pressure: true,
    influence: true
  };

  // Check action restrictions
  if (restrictions.noBuildExcept && restrictions.noBuildExcept !== faction) {
    availableActions.build = false;
  }
  if (restrictions.noPressureExcept && restrictions.noPressureExcept !== faction) {
    availableActions.pressure = false;
  }
  if (restrictions.noInfluenceExcept && restrictions.noInfluenceExcept !== faction) {
    availableActions.influence = false;
  }

  // Special action availability
  const specialActionAvailable = !state.specialsUsed[faction];

  // Check special action conditions if requested
  let specialActionConditionsMet = false;
  if (specialActionAvailable) {
    // Get current submissions to check conditions
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const submissionsSheet = ss.getSheetByName('Submissions');

    if (submissionsSheet) {
      const subData = submissionsSheet.getDataRange().getValues();
      const submissions = {};

      for (let i = 1; i < subData.length; i++) {
        if (subData[i][0] === gameCode && subData[i][1] === state.round) {
          const fac = subData[i][2];
          submissions[fac] = {
            stance: subData[i][3],
            target: subData[i][4]
          };
        }
      }

      const influence = state.influence || calculateInfluence(state);
      specialActionConditionsMet = checkSpecialConditions(faction, state, submissions, influence);
    }
  }

  return {
    success: true,
    availableStances: availableStances,
    availableActions: availableActions,
    specialActionAvailable: specialActionAvailable,
    specialActionConditionsMet: specialActionConditionsMet,
    restrictions: restrictions
  };
}

// ====================
// ROUND RESOLUTION
// ====================

function checkAndResolveRound(gameCode, round) {
  const status = getSubmissionStatus(gameCode);
  if (status.allSubmitted) {
    resolveRound(gameCode, round);
  }
}

function resolveRound(gameCode, round) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const submissionsSheet = ss.getSheetByName('Submissions');
  const statesSheet = ss.getSheetByName('GameStates');

  // Get submissions
  const subData = submissionsSheet.getDataRange().getValues();
  const submissions = {};

  for (let i = 1; i < subData.length; i++) {
    if (subData[i][0] === gameCode && subData[i][1] === round) {
      const faction = subData[i][2];
      submissions[faction] = {
        stance: subData[i][3],
        target: subData[i][4],
        action: subData[i][5],
        useSpecial: subData[i][6] === 'yes'
      };
    }
  }

  // Get current state
  const gameState = getGameState(gameCode);
  let state = gameState.state;

  // 1. Apply underdog mechanism
  const influence = calculateInfluence(state);
  const underdogFactions = [];
  FACTIONS.forEach(f => {
    if (influence[f] < 12) {
      underdogFactions.push(f);
    }
  });

  // 2. Calculate action levels based on stances
  const actionLevels = calculateActionLevels(submissions, underdogFactions);

  // Store round data for history
  const roundStances = {};
  const roundActions = {};
  FACTIONS.forEach(f => {
    if (submissions[f]) {
      roundStances[f] = {
        stance: submissions[f].stance,
        target: submissions[f].target
      };
      roundActions[f] = {
        action: submissions[f].action,
        level: actionLevels[f],
        useSpecial: submissions[f].useSpecial
      };
    }
  });

  // 3. Execute regular actions
  state = executeActions(state, submissions, actionLevels);

  // 4. Execute special actions
  state = executeSpecialActions(state, submissions, actionLevels, influence);

  // 5. Calculate round scores
  const scoresBefore = { ...state.scores };
  state = calculateRoundScores(state);

  // Calculate score changes for this round
  const roundScores = {};
  FACTIONS.forEach(f => {
    roundScores[f] = state.scores[f] - scoresBefore[f];
  });
  state.lastRoundScores = roundScores;

  // Store round result
  const roundResult = {
    round: round,
    stances: roundStances,
    actions: roundActions,
    scores: roundScores
  };

  if (!state.roundHistory) {
    state.roundHistory = [];
  }
  state.roundHistory.push(roundResult);
  state.lastRoundResult = roundResult;

  // 6. Clear previous round restrictions (they were for this round that just resolved)
  state.nextRoundRestrictions = {};

  // 7. Advance round
  state.round += 1;

  // 8. Check if game ended
  if (state.round > 7) {
    state = finalizeGame(state);
  }

  // Update state
  const stateData = statesSheet.getDataRange().getValues();
  for (let i = 1; i < stateData.length; i++) {
    if (stateData[i][0] === gameCode) {
      statesSheet.getRange(i + 1, 2).setValue(JSON.stringify(state));
      statesSheet.getRange(i + 1, 3).setValue(new Date());
      break;
    }
  }
}

// ====================
// INFLUENCE CALCULATION
// ====================

function calculateInfluence(state) {
  let totalPower = 0;
  const factionPower = {};

  FACTIONS.forEach(f => factionPower[f] = 0);

  CLASSES.forEach(cls => {
    const pop = state.populations[cls];
    const perCap = state.perCapita[cls];
    const totalClassPower = pop * perCap;

    const alignmentSum = Object.values(state.alignments[cls]).reduce((a, b) => a + b, 0);

    FACTIONS.forEach(f => {
      const alignment = state.alignments[cls][f];
      const powerToFaction = (alignment / alignmentSum) * totalClassPower;
      factionPower[f] += powerToFaction;
    });

    totalPower += totalClassPower;
  });

  const influence = {};
  FACTIONS.forEach(f => {
    influence[f] = (factionPower[f] / totalPower) * 100;
  });

  return influence;
}

// ====================
// ACTION LEVEL CALCULATION
// ====================

function calculateActionLevels(submissions, underdogFactions) {
  const levels = {};

  // Initialize all to 'normal' with underdog boost if applicable
  FACTIONS.forEach(f => {
    if (underdogFactions.includes(f)) {
      levels[f] = 'boosted'; // underdog: normal -> boosted
    } else {
      levels[f] = 'normal';
    }
  });

  // Apply stance effects
  FACTIONS.forEach(f => {
    const sub = submissions[f];
    if (!sub) return;

    const stance = sub.stance;
    const target = sub.target;

    // Aggressive: boost self
    if (stance === 'aggressive') {
      levels[f] = boostLevel(levels[f]);
    }

    // Cooperative: boost target
    if (stance === 'cooperative') {
      levels[target] = boostLevel(levels[target]);
    }
  });

  // Check for mutual cooperation (double boost)
  FACTIONS.forEach(f => {
    const sub = submissions[f];
    if (!sub) return;

    if (sub.stance === 'cooperative') {
      const target = sub.target;
      const targetSub = submissions[target];
      if (targetSub && targetSub.stance === 'cooperative' && targetSub.target === f) {
        // Mutual cooperation: boost both to max
        levels[f] = 'super';
        levels[target] = 'super';
      }
    }
  });

  // Apply aggressive weakening
  FACTIONS.forEach(f => {
    const sub = submissions[f];
    if (!sub) return;

    if (sub.stance === 'aggressive') {
      const target = sub.target;
      levels[target] = weakenLevel(levels[target]);
    }
  });

  // Apply defensive immunity and nullification
  FACTIONS.forEach(f => {
    const sub = submissions[f];
    if (!sub) return;

    if (sub.stance === 'defensive') {
      // Check if softened by cooperative stance
      let softened = false;
      FACTIONS.forEach(other => {
        const otherSub = submissions[other];
        if (otherSub && otherSub.stance === 'cooperative' && otherSub.target === f) {
          softened = true;
        }
      });

      if (softened) {
        // Defensive is softened: self stays as is, but doesn't nullify target
        // Reset self to 'normal' or underdog level
        if (underdogFactions.includes(f)) {
          levels[f] = 'boosted';
        } else {
          levels[f] = 'normal';
        }
      } else {
        // Defensive grants immunity: reset self and nullify target
        if (underdogFactions.includes(f)) {
          levels[f] = 'boosted';
        } else {
          levels[f] = 'normal';
        }

        const target = sub.target;
        if (underdogFactions.includes(target)) {
          levels[target] = 'boosted';
        } else {
          levels[target] = 'normal';
        }
      }
    }
  });

  return levels;
}

function boostLevel(level) {
  if (level === 'limited') return 'normal';
  if (level === 'normal') return 'boosted';
  if (level === 'boosted') return 'super';
  return 'super';
}

function weakenLevel(level) {
  if (level === 'super') return 'boosted';
  if (level === 'boosted') return 'normal';
  if (level === 'normal') return 'limited';
  return 'limited';
}

function getLevelMultiplier(level) {
  if (level === 'limited') return 0.5;
  if (level === 'normal') return 1;
  if (level === 'boosted') return 2;
  if (level === 'super') return 4;
  return 1;
}

// ====================
// ACTION EXECUTION
// ====================

function executeActions(state, submissions, actionLevels) {
  FACTIONS.forEach(faction => {
    const sub = submissions[faction];
    if (!sub) return;

    const multiplier = getLevelMultiplier(actionLevels[faction]);
    const actionType = sub.action;

    // Execute faction-specific action
    state = executeFactionAction(state, faction, actionType, multiplier);
  });

  return state;
}

function executeFactionAction(state, faction, actionType, multiplier) {
  const actions = {
    capitalists: {
      build: () => {
        // Industrialization
        state.populations.laborers += Math.round(100000 * multiplier);
        state.perCapita.merchants += Math.round(5 * multiplier);
      },
      pressure: () => {
        // Monopolization
        state.populations.merchants += Math.round(10000 * multiplier);
        state.populations.nobles -= Math.round(10000 * multiplier);
      },
      influence: () => {
        // Free Press
        state.alignments.merchants.capitalists += Math.round(20 * multiplier);
        state.alignments.bureaucrats.capitalists += Math.round(20 * multiplier);
      }
    },
    devout: {
      build: () => {
        // Expand Endowments
        state.perCapita.bureaucrats -= Math.round(5 * multiplier);
        state.perCapita.clergy += Math.round(10 * multiplier);
      },
      pressure: () => {
        // Declare Jihad
        state.populations.bureaucrats -= Math.round(10000 * multiplier);
        state.populations.soldiers += Math.round(30000 * multiplier);
      },
      influence: () => {
        // Ramadan Festivals
        CLASSES.forEach(cls => {
          state.alignments[cls].devout += Math.round(5 * multiplier);
        });
        state.populations.soldiers -= Math.round(30000 * multiplier);
      }
    },
    intellectuals: {
      build: () => {
        // Polytechnic Universities
        state.perCapita.bureaucrats += Math.round(5 * multiplier);
        state.perCapita.nobles -= Math.round(10 * multiplier);
      },
      pressure: () => {
        // Critique Tradition
        state.populations.clergy -= Math.round(10000 * multiplier);
        state.perCapita.farmers -= Math.round(2 * multiplier);
      },
      influence: () => {
        // Underground Publications
        state.alignments.bureaucrats.intellectuals += Math.round(20 * multiplier);
        state.perCapita.soldiers -= Math.round(2 * multiplier);
      }
    },
    landlords: {
      build: () => {
        // Enclosure
        state.populations.farmers += Math.round(50000 * multiplier);
        state.perCapita.nobles += Math.round(10 * multiplier);
      },
      pressure: () => {
        // Private Militias
        state.populations.bureaucrats += Math.round(10000 * multiplier);
        state.perCapita.laborers -= Math.round(2 * multiplier);
      },
      influence: () => {
        // Decadent Gatherings
        state.perCapita.clergy -= Math.round(10 * multiplier);
        state.alignments.nobles.landlords += Math.round(20 * multiplier);
      }
    },
    military: {
      build: () => {
        // Prussian Reforms
        state.alignments.nobles.military += Math.round(20 * multiplier);
        state.perCapita.soldiers += Math.round(2 * multiplier);
      },
      pressure: () => {
        // Martial Law
        state.populations.farmers -= Math.round(50000 * multiplier);
        state.perCapita.merchants -= Math.round(5 * multiplier);
      },
      influence: () => {
        // War Against Infidels
        CLASSES.forEach(cls => {
          state.alignments[cls].military += Math.round(5 * multiplier);
        });
        state.populations.clergy += Math.round(10000 * multiplier);
      }
    },
    workers: {
      build: () => {
        // Worker Cooperatives
        state.perCapita.soldiers += Math.round(2 * multiplier);
        state.perCapita.laborers += Math.round(2 * multiplier);
      },
      pressure: () => {
        // General Strike
        state.populations.merchants -= Math.round(10000 * multiplier);
        state.alignments.merchants.intellectuals += Math.round(20 * multiplier);
      },
      influence: () => {
        // Class Consciousness
        state.alignments.farmers.workers += Math.round(20 * multiplier);
        state.alignments.laborers.workers += Math.round(20 * multiplier);
      }
    }
  };

  if (actions[faction] && actions[faction][actionType]) {
    actions[faction][actionType]();
  }

  // Adjust peasant population for net changes
  const totalPop = Object.values(state.populations).reduce((a, b) => a + b, 0);
  const expectedTotal = 6000000;
  state.populations.peasants += (expectedTotal - totalPop);

  // Ensure no negative values
  CLASSES.forEach(cls => {
    if (state.populations[cls] < 0) state.populations[cls] = 0;
    if (state.perCapita[cls] < 0) state.perCapita[cls] = 0;
  });

  CLASSES.forEach(cls => {
    FACTIONS.forEach(f => {
      if (state.alignments[cls][f] < 0) state.alignments[cls][f] = 0;
    });
  });

  return state;
}

// ====================
// SPECIAL ACTIONS
// ====================

function executeSpecialActions(state, submissions, actionLevels, influence) {
  FACTIONS.forEach(faction => {
    const sub = submissions[faction];
    if (!sub || !sub.useSpecial) return;
    if (state.specialsUsed[faction]) return;

    const canUse = checkSpecialConditions(faction, state, submissions, influence);
    if (!canUse) return;

    // Mark as used
    state.specialsUsed[faction] = true;

    // Apply effects
    state = applySpecialEffect(state, faction);
  });

  return state;
}

function checkSpecialConditions(faction, state, submissions, influence) {
  const conditions = {
    military: () => {
      // Military Coup: influence > 20% and no other faction > 25%, OR at least 3 factions aggressive
      const militaryInf = influence.military || 0;
      const othersMax = Math.max(...FACTIONS.filter(f => f !== 'military').map(f => influence[f] || 0));
      const cond1 = militaryInf > 20 && othersMax <= 25;

      let aggressiveCount = 0;
      FACTIONS.forEach(f => {
        if (f !== 'military' && submissions[f] && submissions[f].stance === 'aggressive') {
          aggressiveCount++;
        }
      });
      const cond2 = aggressiveCount >= 3;

      return cond1 || cond2;
    },
    intellectuals: () => {
      // Constitutional Revolution: influence > 15% and landlords < 20%, AND self + 2 others cooperative
      const intInf = influence.intellectuals || 0;
      const landInf = influence.landlords || 0;
      const cond1 = intInf > 15 && landInf < 20;

      let coopCount = 0;
      FACTIONS.forEach(f => {
        if (submissions[f] && submissions[f].stance === 'cooperative') {
          coopCount++;
        }
      });
      const cond2 = coopCount >= 3 && submissions.intellectuals && submissions.intellectuals.stance === 'cooperative';

      return cond1 && cond2;
    },
    workers: () => {
      // General Strike (special): influence > 15% and capitalists < 20%, AND only self is aggressive
      const workInf = influence.workers || 0;
      const capInf = influence.capitalists || 0;
      const cond1 = workInf > 15 && capInf < 20;

      let aggressiveCount = 0;
      FACTIONS.forEach(f => {
        if (submissions[f] && submissions[f].stance === 'aggressive') {
          aggressiveCount++;
        }
      });
      const cond2 = aggressiveCount === 1 && submissions.workers && submissions.workers.stance === 'aggressive';

      return cond1 && cond2;
    },
    devout: () => {
      // Issue Fatwa: influence > 25% and at least one faction < 8%, AND self defensive + at least 2 others aggressive
      const devInf = influence.devout || 0;
      const anyLow = FACTIONS.some(f => (influence[f] || 0) < 8);
      const cond1 = devInf > 25 && anyLow;

      let aggressiveCount = 0;
      FACTIONS.forEach(f => {
        if (f !== 'devout' && submissions[f] && submissions[f].stance === 'aggressive') {
          aggressiveCount++;
        }
      });
      const cond2 = submissions.devout && submissions.devout.stance === 'defensive' && aggressiveCount >= 2;

      return cond1 && cond2;
    },
    landlords: () => {
      // Coronation Ceremony: influence > 25% and no other faction > 20%, AND no one aggressive vs self
      const landInf = influence.landlords || 0;
      const othersMax = Math.max(...FACTIONS.filter(f => f !== 'landlords').map(f => influence[f] || 0));
      const cond1 = landInf > 25 && othersMax <= 20;

      let aggressiveVsSelf = false;
      FACTIONS.forEach(f => {
        if (submissions[f] && submissions[f].stance === 'aggressive' && submissions[f].target === 'landlords') {
          aggressiveVsSelf = true;
        }
      });
      const cond2 = !aggressiveVsSelf;

      return cond1 && cond2;
    },
    capitalists: () => {
      // Privatization: influence > 20% and top faction < 25%, AND at least 2 others cooperate with self
      const capInf = influence.capitalists || 0;
      const topInf = Math.max(...FACTIONS.map(f => influence[f] || 0));
      const cond1 = capInf > 20 && topInf < 25;

      let coopWithSelf = 0;
      FACTIONS.forEach(f => {
        if (f !== 'capitalists' && submissions[f] && submissions[f].stance === 'cooperative' && submissions[f].target === 'capitalists') {
          coopWithSelf++;
        }
      });
      const cond2 = coopWithSelf >= 2;

      return cond1 && cond2;
    }
  };

  return conditions[faction] ? conditions[faction]() : false;
}

function applySpecialEffect(state, faction) {
  const effects = {
    military: () => {
      // Military Coup: soldiers per capita +10, next round no one can choose aggressive except self
      state.perCapita.soldiers += 10;
      state.nextRoundRestrictions = state.nextRoundRestrictions || {};
      state.nextRoundRestrictions.noAggressiveExcept = 'military';
    },
    intellectuals: () => {
      // Constitutional Revolution: bureaucrats per capita +50, next round influence actions blocked except self
      state.perCapita.bureaucrats += 50;
      state.nextRoundRestrictions = state.nextRoundRestrictions || {};
      state.nextRoundRestrictions.noInfluenceExcept = 'intellectuals';
    },
    workers: () => {
      // General Strike: laborers per capita +10, next round build actions blocked except self
      state.perCapita.laborers += 10;
      state.nextRoundRestrictions = state.nextRoundRestrictions || {};
      state.nextRoundRestrictions.noBuildExcept = 'workers';
    },
    devout: () => {
      // Issue Fatwa: clergy per capita +50, next round pressure actions blocked except self
      state.perCapita.clergy += 50;
      state.nextRoundRestrictions = state.nextRoundRestrictions || {};
      state.nextRoundRestrictions.noPressureExcept = 'devout';
    },
    landlords: () => {
      // Coronation Ceremony: nobles per capita +50, next round cooperative blocked except from/to self
      state.perCapita.nobles += 50;
      state.nextRoundRestrictions = state.nextRoundRestrictions || {};
      state.nextRoundRestrictions.noCooperativeExcept = 'landlords';
    },
    capitalists: () => {
      // Privatization: merchants per capita +50, next round defensive blocked except self
      state.perCapita.merchants += 50;
      state.nextRoundRestrictions = state.nextRoundRestrictions || {};
      state.nextRoundRestrictions.noDefensiveExcept = 'capitalists';
    }
  };

  if (effects[faction]) {
    effects[faction]();
  }

  return state;
}

// ====================
// SCORING
// ====================

function calculateRoundScores(state) {
  const influence = calculateInfluence(state);

  FACTIONS.forEach(f => {
    const inf = influence[f] || 0;

    if (inf > 25) {
      state.scores[f] += 15;
    } else if (inf > 20) {
      state.scores[f] += 10;
    } else if (inf > 15) {
      state.scores[f] += 5;
    }
  });

  return state;
}

function finalizeGame(state) {
  // Add special action bonuses
  FACTIONS.forEach(f => {
    if (state.specialsUsed[f]) {
      state.scores[f] += 30;
    }
  });

  // Determine winner
  let maxScore = -1;
  let winner = null;

  FACTIONS.forEach(f => {
    if (state.scores[f] > maxScore) {
      maxScore = state.scores[f];
      winner = f;
    }
  });

  state.winner = winner;
  state.gameEnded = true;

  return state;
}

// ====================
// UTILITY FUNCTIONS
// ====================

function getOrCreateSheet(ss, name) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);

    // Add headers
    if (name === 'Games') {
      sheet.appendRow(['GameCode', 'Created', 'Status', 'Round']);
    } else if (name === 'GameStates') {
      sheet.appendRow(['GameCode', 'State', 'LastUpdated']);
    } else if (name === 'Submissions') {
      sheet.appendRow(['GameCode', 'Round', 'Faction', 'Stance', 'Target', 'Action', 'UseSpecial', 'Timestamp']);
    }
  }
  return sheet;
}

function generateGameCode() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}
