const CHOICES = ['rock', 'paper', 'scissors'];

const RULES = {
  rock: {
    beats: 'scissors',
    losesTo: 'paper',
  },
  paper: {
    beats: 'rock',
    losesTo: 'scissors',
  },
  scissors: {
    beats: 'paper',
    losesTo: 'rock',
  },
}

module.exports = {
  CHOICES,
  RULES, 
};
