import { z } from "zod";

export const PostSearchParamsSchema = z.object({
  limit: z.number().optional(),
  page: z.number(),
});

export type PostSearchParamsSchemaType = z.infer<typeof PostSearchParamsSchema>;

export const PostSchema = z.object({
  name: z
    .string({ message: "Name is required" })
    .max(25, { message: "Name should not be more than 25 characters" }),
  description: z.string({ message: "Post is required" }).max(500, {
    message: "Post should not be more than 500 characters",
  }),
});

export type PostSchemaType = z.infer<typeof PostSchema>;
