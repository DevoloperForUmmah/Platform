import app from "./app.js";
import config from "./app/config/dotenv.config.js";
import connectDDB from "./app/utils/db.js";

const port = config.port || 5000;
const main = async () => {
  await connectDDB();
  app.listen(port, () => {
    console.log(`Crowdfunding Platform app listening on port ${port}`);
  });
};

main();
