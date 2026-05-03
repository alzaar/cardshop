// import { ParsedQs } from "express";
import db from "../db";

type filterParams = {
  limit: number;
  cursor: string;
  sort?: string;
  order?: "asc" | "desc";
  search?: string;
};

export const getCards = async ({ limit, cursor, order }: filterParams) => {
  const query = `
    SELECT *
    FROM yugioh AS yu
    WHERE yu.id > $1
    ORDER BY yu.id ${order}
    LIMIT $2
  `;

  return db.any(query, [cursor, limit]);
};
