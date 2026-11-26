  'use strict';

  const fs = require('fs');
  const {
    CHOICES,
    RULES,
  } = require('./constants');
  const {
    InvalidInputError,
  } = require('./errors');

  /**
   * Class representing a Rock-Paper-Scissors game.
   */
  class RockPaperScissors {
    /**
     * Creates an instance of RockPaperScissors.
     * Initializes the game record with wins, losses, and draws.
     * @constructor
     */
    constructor() {
      this.record = {
        wins: 0,
        losses: 0,
        draws: 0,
      };
    }
    
    /**
     * Read the record first time, if it doesn't exist, create it
     * @returns {void} return of callback function
     */
    loadRecord(callback) {
      fs.readFile('record.json', 'utf-8', function(err, data) {
        if (err && err.code === 'ENOENT') {
          callback(undefined);
        } else {
          const record =  JSON.parse(data);
          callback(record);
        }
      })
    }
    
    /**
     * Convert object status current player into string json and save it into record.json
     * @param {Object} {wins: number, losses: number, draws: number} record - the record of current player
     * @returns {void} return of callback function
     */
    saveRecord(record, callback) {
      const data = JSON.stringify(record);
      fs.writeFile('record.json', data, function(err) {
        if (err) {
          console.log(err);
        }
        callback();
      })
    }
    
    /**
     * Get a random choice for the computer
     * @returns {'rock'|'paper'|'scissors'}
     */
    getComputerChoice() {
      const randomIndex = Math.floor(Math.random() * 3);
      return CHOICES[randomIndex];
    }
    
    /**
     * Determine the winner of a rock-paper-scissors game
     * @param {'rock'|'paper'|'scissors'} playerChoice
     * @param {'rock'|'paper'|'scissors'} computerChoice 
     * @returns {'win'|'loss'|'draw'}
     */
    determineWinner(playerChoice, computerChoice) {
      if (!RULES[playerChoice]) {
        throw new InvalidInputError(playerChoice);
      }
      
      if (playerChoice === computerChoice) {
        return 'draw';
      }
      
      if (RULES[playerChoice].beats === computerChoice) {
        return 'win';
      }

      if (RULES[playerChoice].losesTo === computerChoice) {
        return 'loss';
      }
    }
    
    /**
     * Returns a status message based on the game result.
     * @param {'win'|'loss'|'draw'} result 
     * @returns {'You win!'|'You lose!'|"It's a draw!"}
     */
    statusMessage(result) {
      switch (result) {
        case 'win':
          return 'You win!';
        case 'loss':
          return 'You lose!';
        case 'draw':
          return "It's a draw!";
      }
    }

    /**
     * Update the player's record based on the game result
     * @param {object} record 
     * @param {'win'|'loss'|'draw'} result 
     */
    updateRecord(record, result) {
      switch (result) {
        case 'win':
          record.wins++;
          break;
        case 'loss':
          record.losses++;
          break;
        case 'draw':
          record.draws++;
          break;
      }
    }
  }

  module.exports = RockPaperScissors;
