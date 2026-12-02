import { z } from "zod";

export const MemberSearchParamsSchema = z.object({
  page: z.number(),
  limit: z.number(),
  postId: z.string().optional(),
  query: z.string().optional(),
  batchId: z.string().optional(),
  gender: z.string().optional(),
});

export type MemberSearchParamsSchemaType = z.infer<
  typeof MemberSearchParamsSchema
>;

export const MemberSchema = z
  .object({
    name: z
      .string({ message: "Name is required" })
      .max(50, { message: "Name should not be more than 50 characters" }),
    nickname: z
      .string({ message: "Nickname is required" })
      .max(50, { message: "Nickname should not be more than 50 characters" })
      .optional(),
    email: z
      .string({ message: "Email is required" })
      .max(50, { message: "Email should not be more than 50 characters" })
      .email(),
    phone: z
      .string({ message: "Phone number is required" })
      .max(15, { message: "Phone number should not be more than 15 numbers" }),
    address: z
      .string({ message: "Address  is required" })
      .max(50, { message: "Address should not be more than 50 characters" }),
    profession: z
      .string({ message: "Profession  is required" })
      .max(50, { message: "Profession should not be more than 50 profession" }),
    password: z
      .string()
      .min(1, { message: "Password is required" })
      .min(8, { message: "Password must be at least 8 characters" })
      .max(15, { message: "Password should be at most 15 characters" }),

    confirmPassword: z
      .string()
      .min(1, { message: "Please confirm your password" })
      .min(8, { message: "Password must be at least 8 characters" })
      .max(15, { message: "Password should be at most 15 characters" }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type MemberSchemaType = z.infer<typeof MemberSchema>;

//   BACKEND=================================================================
export const MemberBackendSchema = z.object({
  name: z
    .string({ message: "Name is required" })
    .max(50, { message: "Name should not be more than 50 characters" }),
  nickname: z
    .string({ message: "Nickname is required" })
    .max(50, { message: "Nickname should not be more than 50 characters" })
    .optional(),
  email: z
    .string({ message: "Email is required" })
    .max(50, { message: "Email should not be more than 50 characters" })
    .email(),
  phone: z
    .string({ message: "Phone number is required" })
    .max(15, { message: "Phone number should not be more than 15 numbers" }),
  address: z
    .string({ message: "Address  is required" })
    .max(50, { message: "Address should not be more than 50 characters" }),
  profession: z
    .string({ message: "Profession  is required" })
    .max(50, { message: "Profession should not be more than 50 profession" }),
  password: z
    .string()
    .min(1, { message: "Password is required" })
    .min(8, { message: "Password must be at least 8 characters" })
    .max(15, { message: "Password should be at most 15 characters" }),

  gender: z.string({ message: "Gender is requrired" }),
  batchId: z.string({ message: "Batch ID is requrired" }),
  postId: z.string({ message: "Post ID is requrired" }).optional(),
});

export type MemberBackendSchemaType = z.infer<
  typeof MemberBackendSchema
>;
