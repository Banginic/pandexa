import { z } from "zod";

export const AccountBackendSchema = z.object({
  branchId: z.string(),
  electionId: z.string(),
  votingLocation: z.string(),
  name: z
    .string()
    .min(1, { message: "Name is required" })
    .max(70, { message: "Name should be less than 70 characters" }),
  phone: z
    .string()
    .min(1, { message: "Phone is required" })
    .max(18, { message: "Phone should be less than 18 numbers" }),

  gender: z
    .string()
    .min(1, { message: "Gender is required" })
    .max(6, { message: "Gender should be less than 6 letters" }),

  address: z
    .string()
    .min(1, { message: "Address is required" })
    .max(50, { message: "Address should be less than 50 letters" }),

  country: z
    .string()
    .min(1, { message: "Country is required" })
    .max(20, { message: "Country should be less than 20 letters" }),
});

export type AccountBackendSchemaType = z.infer<typeof AccountBackendSchema>;

export const AccountSchema = z.object({
  name: z
    .string()
    .min(1, { message: "Name is required" })
    .max(70, { message: "Name should be less than 70 characters" }),
  phone: z
    .string()
    .min(1, { message: "Phone is required" })
    .max(18, { message: "Phone should be less than 18 numbers" }),



  address: z
    .string()
    .min(1, { message: "Address is required" })
    .max(50, { message: "Address should be less than 50 letters" }),

  country: z
    .string()
    .min(1, { message: "Country is required" })
    .max(20, { message: "Country should be less than 20 letters" }),
});

export type AccountSchemaType = z.infer<typeof AccountSchema>;
