'use strict';

const readline = require('readline-sync');
const { CHOICES } = require('./constants');
const { InvalidInputError } = require('./errors');

/**
 * Prompts the user for input.
 * @param {string} message 
 * @returns {string}
 */
function promptUser(message) {
  const input = readline.question(message);
  return input;
}

/**
 * Displays the game record.
 * @param {object} record 
 * @returns {void}
 */
function displayRecord(record) {
  console.log(`Wins: ${record.wins} | Losses: ${record.losses} | Draws: ${record.draws}\n`);
}

/**
 * Validates a user input.
 * @param {'rock'|'paper'|'scissors'|'exit'} choice 
 * @returns {'rock'|'paper'|'scissors'|'exit'}
 */
function validateChoice(choice) {
  if (!CHOICES.includes(choice)) {
    throw new InvalidInputError(choice);
  }
  return choice;
}

/**
 * Displays the computer's choice and the game status.
 * @param {'rock'|'paper'|'scissors'} computerChoice 
 * @param {'You win!'|'You lose!'|"It's a draw!"} status 
 * @returns {void}
 */
function displayComputerChoiceAndStatus(computerChoice, status) {
  console.log(`Computer chose: ${computerChoice}. ${status}`);
}

module.exports = {
  promptUser,
  displayRecord,
  validateChoice,
  displayComputerChoiceAndStatus,
};
