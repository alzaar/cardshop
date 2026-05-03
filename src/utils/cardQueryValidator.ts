import { treeifyError } from "zod";
import { Request, Response, NextFunction } from "express";
import querySchema from "../schema/querySchema";

const cardQueryValidator = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const result = querySchema.safeParse(req.query);

  if (!result.success) {
    return res.status(400).json({
      message: "Invalid query parameters",
      errors: treeifyError(result.error),
    });
  }

  req.validatedQuery = result.data;
  next();
};

export default cardQueryValidator;
