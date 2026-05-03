import express from "express";
import "dotenv/config";

import { cardsController } from "./controllers";
import { errorHandler } from "./utils";

const app = express();

app.use(express.json());

app.use("/cards", cardsController);

app.use(errorHandler);

app.listen(process.env.SERVER_PORT, () =>
  console.log(`Server is running on port: ${process.env.SERVER_PORT} 🚀`)
);
