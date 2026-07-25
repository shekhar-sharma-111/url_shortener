const connectMongoDB = require("./src/config/database/mongo");

(async () => {
  await connectMongoDB();
})();