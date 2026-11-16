'use strict';

const {
  InvalidInputError,
} = require('./errors');
const { 
  promptUser,
  displayRecord,
  validateChoice,
  displayComputerChoiceAndStatus,
} = require('./views');
const RockPaperScissors = require('./model');

const game = new RockPaperScissors();

function playGame() {
  game.loadRecord((record) => {
    if (!record) {
      console.log('No saved record found. Starting a new one!');
    } else {
      console.log('Welcome back! Here is your saved record.');
      game.record = record;
    }
    displayRecord(game.record);

    while (true) {
      const playerChoice = promptUser('Choose rock, paper, or scissors (or type exit): ');
      
      if (playerChoice === 'exit') {
        game.saveRecord(game.record, () => {
          console.log('Record saved. See you next time!');
        });
        break;
      }

      try {
        validateChoice(playerChoice);
      } catch (err) {
        if (err instanceof InvalidInputError) {
          console.log(`${err.message}. Please choose rock, paper, or scissors.`);
          continue;
        } else {
          console.log('Something went wrong. Please try again.');
        }
      }

      const computerChoice = game.getComputerChoice();
      const result = game.determineWinner(playerChoice, computerChoice);
      const status = game.statusMessage(result);
    
      displayComputerChoiceAndStatus(computerChoice, status);
      game.updateRecord(game.record, result);
      displayRecord(game.record);
    }
  });
}

module.exports = playGame;
