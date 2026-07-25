const { customAlphabet } = require("nanoid");

const ALPHABET =
  "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

const CODE_LENGTH = 7;

const nanoid = customAlphabet(ALPHABET, CODE_LENGTH);

class ShortCodeService {
  generate() {
    return nanoid();
  }
}

module.exports = ShortCodeService;