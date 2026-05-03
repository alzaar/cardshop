import { NextFunction, Request, Response } from "express";

import * as cardService from "../../services";
import { QUERY_DEFAULTS } from "../../schema/querySchema";

export const getCards = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { limit, cursor, search, sort, order } = req.validatedQuery;

  try {
    const cards = await cardService.getCards({
      limit,
      cursor,
      order,
    });
    const nextCursor =
      cards.length < QUERY_DEFAULTS.LIMIT ? null : cards.length + 1;
    return res.status(200).json({
      data: cards,
      nextCursor,
    });
  } catch (error: unknown) {
    next(error);
  }
};
