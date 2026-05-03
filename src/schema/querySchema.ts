import * as z from "zod";

export enum QUERY_DEFAULTS {
  LIMIT = 10,
  CURSOR = 0,
}

const querySchema = z.object({
  cursor: z
    .string()
    .regex(/^\d+$/)
    .transform(Number)
    .default(QUERY_DEFAULTS.CURSOR),
  limit: z
    .string()
    .regex(/^\d+$/)
    .transform(Number)
    .default(QUERY_DEFAULTS.LIMIT),
  search: z.string().optional(),
  sort: z.string().optional(),
  order: z.enum(["asc", "desc"]).default("asc"),
});

export default querySchema;
