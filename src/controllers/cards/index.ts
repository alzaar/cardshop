import express from "express";

import { getCards } from "./cards.controller";
import { cardQueryValidator, asyncHandler } from "../../utils";

const router = express.Router();

router.get("/", cardQueryValidator, asyncHandler(getCards));

export default router;
