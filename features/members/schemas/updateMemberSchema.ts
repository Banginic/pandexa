import { z } from "zod";

export const UpdateMemberSchema = z.object({
  memberId: z.string({ message: "Member ID is required" }),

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
});

export type UpdateMemberSchemaType = z.infer<typeof UpdateMemberSchema>;
