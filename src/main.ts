import express from "express";
import { Request, Response } from "express";

import cartController from "./cart/cart.controller";
import db from "./db";

const PORT = 3000;
const app = express();

app.use(express.json());

console.log(db);

app.get("/", cartController.viewCart);

app.listen(3000, () => console.log(`Server is running on port: ${PORT}`));
