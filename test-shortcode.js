const ShortCodeService = require("./src/services/shortCode.service");

const generator = new ShortCodeService();

for (let i = 0; i < 10; i++) {
  console.log(generator.generate());
}