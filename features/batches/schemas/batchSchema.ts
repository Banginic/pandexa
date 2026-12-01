import { z } from "zod";

export const BatchSearchParamsSchema = z.object({
  limit: z.number().optional(),
  page: z.number(),
  
});

export type BatchSearchParamsSchemaType = z.infer<
  typeof BatchSearchParamsSchema
>;

export const BactchSchema = z.object({
  name: z
    .string({ message: "Name is required" })
    .max(9, { message: "Name should not be more than 9 characters" }),
  description: z.string({ message: "Description is required" }).max(500, {
    message: "Description should not be more than 500 characters",
  }),
});

export type BatchSchemaType = z.infer<typeof BactchSchema>;
