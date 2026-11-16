'use strict';

class InvalidInputError extends Error {
  constructor(input) {
    super(`Invalid input: ${input}`);
    this.name = 'InvalidInputError';
    this.input = input;
  }
}

module.exports = {
  InvalidInputError,
};
